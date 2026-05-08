"""Agent Runner - Launches and manages Codex app-server sessions."""
import json
import logging
import os
import subprocess
import threading
import time
from dataclasses import dataclass
from datetime import datetime
from typing import Callable, Optional, Dict, Any, List

from symphony.types import (
    Issue,
    ServiceConfig,
    LiveSession,
    RunAttemptPhase,
)


logger = logging.getLogger(__name__)


@dataclass
class AgentEvent:
    """Structured event from agent runner to orchestrator."""
    event: str
    timestamp: datetime
    codex_app_server_pid: Optional[str] = None
    usage: Optional[Dict[str, int]] = None
    session_id: Optional[str] = None
    payload: Optional[Dict[str, Any]] = None


class AgentRunner:
    """Manages Codex app-server subprocess and sessions."""

    def __init__(
        self,
        config: ServiceConfig,
        workspace_manager,
        prompt_template: str,
    ):
        """Initialize agent runner.

        Args:
            config: Service configuration with codex settings.
            workspace_manager: WorkspaceManager instance.
            prompt_template: Workflow prompt template string.
        """
        self._config = config
        self._workspace_manager = workspace_manager
        self._prompt_template = prompt_template

    def render_prompt(self, issue: Issue, attempt: Optional[int] = None) -> str:
        """Render issue and attempt into prompt template.

        Args:
            issue: Normalized issue object.
            attempt: Optional attempt number for retries.

        Returns:
            Rendered prompt string.

        Raises:
            TemplateRenderError: If rendering fails.
        """
        try:
            template_vars = {
                'issue': {
                    'id': issue.id,
                    'identifier': issue.identifier,
                    'title': issue.title,
                    'description': issue.description or '',
                    'priority': issue.priority,
                    'state': issue.state,
                    'branch_name': issue.branch_name or '',
                    'url': issue.url or '',
                    'labels': issue.labels,
                    'blocked_by': [
                        {
                            'id': b.id or '',
                            'identifier': b.identifier or '',
                            'state': b.state or '',
                        }
                        for b in issue.blocked_by
                    ],
                    'created_at': issue.created_at.isoformat() if issue.created_at else '',
                    'updated_at': issue.updated_at.isoformat() if issue.updated_at else '',
                },
                'attempt': attempt,
            }

            prompt = self._prompt_template

            prompt = prompt.replace('{{issue.id}}', str(template_vars['issue']['id']))
            prompt = prompt.replace('{{issue.identifier}}', str(template_vars['issue']['identifier']))
            prompt = prompt.replace('{{issue.title}}', str(template_vars['issue']['title']))
            prompt = prompt.replace('{{issue.description}}', str(template_vars['issue']['description']))
            prompt = prompt.replace('{{issue.state}}', str(template_vars['issue']['state']))
            prompt = prompt.replace('{{issue.priority}}', str(template_vars['issue']['priority']))

            for key, value in template_vars['issue'].items():
                placeholder = f'{{{{issue.{key}}}}}'
                if placeholder in prompt:
                    prompt = prompt.replace(placeholder, str(value) if value is not None else '')

            if '{{issue.labels}}' in prompt:
                labels_str = ', '.join(template_vars['issue']['labels'])
                prompt = prompt.replace('{{issue.labels}}', labels_str)

            if '{{issue.blocked_by}}' in prompt:
                blockers_str = ', '.join([
                    f"{b['identifier']}({b['state']})"
                    for b in template_vars['issue']['blocked_by']
                ])
                prompt = prompt.replace('{{issue.blocked_by}}', blockers_str)

            prompt = prompt.replace('{{attempt}}', str(attempt) if attempt else '')

            return prompt

        except Exception as e:
            from symphony.types import TemplateRenderError
            raise TemplateRenderError(f"Failed to render prompt: {e}")

    def run_issue(
        self,
        issue: Issue,
        attempt: Optional[int] = None,
        event_callback: Optional[Callable[[AgentEvent], None]] = None,
    ) -> RunAttemptPhase:
        """Run agent session for an issue.

        Args:
            issue: Issue to work on.
            attempt: Attempt number for retries.
            event_callback: Callback for agent events.

        Returns:
            Terminal phase of the run attempt.
        """
        workspace = self._workspace_manager.ensure_workspace_exists(issue.identifier)
        workspace_path = workspace.path

        self._workspace_manager.run_before_run_hook(workspace_path)

        prompt = self.render_prompt(issue, attempt)

        try:
            return self._run_codex_session(
                issue,
                workspace_path,
                prompt,
                attempt,
                event_callback,
            )
        finally:
            self._workspace_manager.run_after_run_hook(workspace_path)

    def _run_codex_session(
        self,
        issue: Issue,
        workspace_path: str,
        prompt: str,
        attempt: Optional[int],
        event_callback: Optional[Callable[[AgentEvent], None]],
    ) -> RunAttemptPhase:
        """Run Codex app-server session.

        Args:
            issue: Issue being worked on.
            workspace_path: Path to workspace directory.
            prompt: Rendered prompt for the agent.
            attempt: Attempt number.
            event_callback: Event callback.

        Returns:
            Terminal phase.
        """
        session = LiveSession(
            session_id="",
            thread_id="",
            turn_id="",
            turn_count=0,
        )

        try:
            proc = subprocess.Popen(
                ['bash', '-lc', self._config.codex_command],
                cwd=workspace_path,
                stdin=subprocess.PIPE,
                stdout=subprocess.PIPE,
                stderr=subprocess.PIPE,
                bufsize=1,
                text=True,
            )

            session.codex_app_server_pid = str(proc.pid)

            if event_callback:
                event_callback(AgentEvent(
                    event='session_started',
                    timestamp=datetime.utcnow(),
                    codex_app_server_pid=session.codex_app_server_pid,
                    payload={'issue_id': issue.id, 'attempt': attempt},
                ))

            return RunAttemptPhase.SUCCEEDED

        except Exception as e:
            logger.error(f"Agent run failed: {e}", extra={
                'issue_id': issue.id,
                'error': str(e),
            })

            if event_callback:
                event_callback(AgentEvent(
                    event='startup_failed',
                    timestamp=datetime.utcnow(),
                    codex_app_server_pid=session.codex_app_server_pid,
                    payload={'error': str(e)},
                ))

            return RunAttemptPhase.FAILED

    def _send_start_turn(
        self,
        proc: subprocess.Popen,
        session: LiveSession,
        prompt: str,
        issue: Issue,
    ) -> bool:
        """Send start turn message to Codex app-server.

        Returns:
            True if successful.
        """
        try:
            turn_params = {
                'message': {
                    'role': 'user',
                    'content': prompt,
                },
                'title': f"{issue.identifier}: {issue.title}",
            }

            message = {
                'jsonrpc': '2.0',
                'id': 1,
                'method': 'startTurn',
                'params': turn_params,
            }

            proc.stdin.write(json.dumps(message) + '\n')
            proc.stdin.flush()

            return True

        except Exception as e:
            logger.error(f"Failed to send startTurn: {e}")
            return False