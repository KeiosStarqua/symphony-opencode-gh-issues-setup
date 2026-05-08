"""Orchestrator - Main orchestration engine for Symphony."""
import logging
import threading
import time
from datetime import datetime
from typing import Optional, List, Dict, Callable

from symphony.types import (
    Issue,
    ServiceConfig,
    OrchestratorRuntimeState,
    RunningEntry,
    LiveSession,
    RetryEntry,
    RunAttemptPhase,
)
from symphony.tracker.base import IssueTrackerClient
from symphony.workspace import WorkspaceManager
from symphony.agent_runner import AgentRunner, AgentEvent


logger = logging.getLogger(__name__)


class Orchestrator:
    """Main orchestration engine managing poll tick, dispatch, and reconciliation."""

    def __init__(
        self,
        config: ServiceConfig,
        tracker_client: IssueTrackerClient,
        workspace_manager: WorkspaceManager,
        agent_runner: AgentRunner,
        workflow_prompt_template: str,
    ):
        """Initialize orchestrator.

        Args:
            config: Service configuration.
            tracker_client: Issue tracker client.
            workspace_manager: Workspace manager.
            agent_runner: Agent runner.
            workflow_prompt_template: Prompt template for rendering.
        """
        self._config = config
        self._tracker = tracker_client
        self._workspace_manager = workspace_manager
        self._agent_runner = agent_runner
        self._prompt_template = workflow_prompt_template

        self._state = OrchestratorRuntimeState(
            poll_interval_ms=config.polling_interval_ms,
            max_concurrent_agents=config.agent_max_concurrent_agents,
        )

        self._running = False
        self._stop_event = threading.Event()
        self._tick_thread: Optional[threading.Thread] = None

    def start(self) -> None:
        """Start the orchestrator polling loop."""
        if self._running:
            return

        self._running = True
        self._stop_event.clear()

        self._startup_terminal_cleanup()

        self._tick_thread = threading.Thread(target=self._poll_loop, daemon=True)
        self._tick_thread.start()

        logger.info("Orchestrator started", extra={
            'poll_interval_ms': self._config.polling_interval_ms,
            'max_concurrent': self._config.agent_max_concurrent_agents,
        })

    def stop(self) -> None:
        """Stop the orchestrator polling loop."""
        if not self._running:
            return

        self._running = False
        self._stop_event.set()

        if self._tick_thread:
            self._tick_thread.join(timeout=5)

        for retry_entry in list(self._state.retry_attempts.values()):
            pass

        logger.info("Orchestrator stopped")

    def _startup_terminal_cleanup(self) -> None:
        """Clean up workspaces for issues already in terminal states."""
        logger.info("Running startup terminal workspace cleanup")

        try:
            terminal_issues = self._tracker.fetch_issues_by_states(
                self._config.tracker_terminal_states
            )

            for issue in terminal_issues:
                workspace_key = self._sanitize_key(issue.identifier)
                workspace_path = self._workspace_manager.ensure_workspace_exists(
                    issue.identifier
                ).path

                self._workspace_manager.cleanup_workspace(
                    workspace_path,
                    issue.identifier,
                )

            logger.info(
                f"Startup cleanup completed",
                extra={'cleaned_count': len(terminal_issues)},
            )

        except Exception as e:
            logger.warning(f"Startup terminal cleanup failed: {e}")

    def _poll_loop(self) -> None:
        """Main polling loop."""
        while self._running and not self._stop_event.is_set():
            try:
                self._tick()
            except Exception as e:
                logger.error(f"Poll tick failed: {e}")

            self._stop_event.wait(self._state.poll_interval_ms / 1000)

    def _tick(self) -> None:
        """Execute one poll tick."""
        self._reconcile_running_issues()

        self._process_retry_queue()

        self._dispatch_eligible_issues()

    def _reconcile_running_issues(self) -> None:
        """Reconcile active runs - stall detection and state refresh."""
        for issue_id, entry in list(self._state.running.items()):
            self._check_stall(entry)

        try:
            if not self._state.running:
                return

            issue_ids = list(self._state.running.keys())
            states = self._tracker.fetch_issue_states_by_ids(issue_ids)

            for issue_id, state in states.items():
                if issue_id not in self._state.running:
                    continue

                entry = self._state.running[issue_id]

                if state.lower() in [s.lower() for s in self._config.tracker_terminal_states]:
                    self._terminate_workspace(entry, f"terminal_state:{state}")
                    del self._state.running[issue_id]
                    self._state.completed.add(issue_id)

                elif state.lower() not in [s.lower() for s in self._config.tracker_active_states]:
                    self._terminate_workspace(entry, f"non_active_state:{state}")
                    if issue_id in self._state.running:
                        del self._state.running[issue_id]
                    self._state.completed.add(issue_id)

                else:
                    entry.issue_state = state

        except Exception as e:
            logger.error(f"State refresh failed: {e}")

    def _check_stall(self, entry: RunningEntry) -> None:
        """Check if running issue has stalled.

        Args:
            entry: Running entry to check.
        """
        if self._config.codex_stall_timeout_ms <= 0:
            return

        session = entry.session
        if not session:
            return

        now = datetime.utcnow()
        last_ts = session.last_codex_timestamp or entry.started_at

        elapsed_ms = (now - last_ts).total_seconds() * 1000

        if elapsed_ms > self._config.codex_stall_timeout_ms:
            logger.warning(
                "Worker stalled - terminating",
                extra={
                    'issue_id': entry.issue_id,
                    'issue_identifier': entry.issue_identifier,
                    'elapsed_ms': elapsed_ms,
                }
            )
            self._schedule_retry(entry, "stall")
            if entry.issue_id in self._state.running:
                del self._state.running[entry.issue_id]

    def _process_retry_queue(self) -> None:
        """Process retry entries that are due."""
        now_ms = int(time.time() * 1000)

        for issue_id, retry_entry in list(self._state.retry_attempts.items()):
            if retry_entry.due_at_ms > now_ms:
                continue

            del self._state.retry_attempts[issue_id]

            self._handle_retry(retry_entry)

    def _handle_retry(self, retry_entry: RetryEntry) -> None:
        """Handle retry timer fired.

        Args:
            retry_entry: Retry entry that fired.
        """
        try:
            candidates = self._tracker.fetch_candidate_issues()

            matching_issue = None
            for issue in candidates:
                if issue.id == retry_entry.issue_id:
                    matching_issue = issue
                    break

            if not matching_issue:
                logger.info(
                    "Retry issue no longer candidate - releasing",
                    extra={'issue_id': retry_entry.issue_id},
                )
                self._state.claimed.discard(retry_entry.issue_id)
                return

            available_slots = self._get_available_slots()
            if available_slots <= 0:
                self._schedule_retry(
                    self._make_retry_entry(retry_entry, self._state.codex_totals),
                    "no_slots",
                )
                return

            self._dispatch_issue(matching_issue, retry_entry.attempt)

        except Exception as e:
            logger.error(f"Retry handling failed: {e}")
            self._state.claimed.discard(retry_entry.issue_id)

    def _dispatch_eligible_issues(self) -> None:
        """Fetch candidates and dispatch eligible issues."""
        try:
            candidates = self._tracker.fetch_candidate_issues()
        except Exception as e:
            logger.error(f"Failed to fetch candidates: {e}")
            return

        sorted_issues = self._sort_issues(candidates)

        available_slots = self._get_available_slots()

        for issue in sorted_issues:
            if available_slots <= 0:
                break

            if not self._is_dispatch_eligible(issue):
                continue

            self._dispatch_issue(issue, attempt=None)
            available_slots -= 1

    def _is_dispatch_eligible(self, issue: Issue) -> bool:
        """Check if issue is eligible for dispatch.

        Args:
            issue: Issue to check.

        Returns:
            True if eligible for dispatch.
        """
        if issue.state.lower() not in [s.lower() for s in self._config.tracker_active_states]:
            return False

        if issue.state.lower() in [s.lower() for s in self._config.tracker_terminal_states]:
            return False

        if issue.id in self._state.running:
            return False

        if issue.id in self._state.claimed:
            return False

        if issue.state.lower() == 'todo' and issue.has_non_terminal_blockers():
            return False

        return True

    def _get_available_slots(self) -> int:
        """Get number of available dispatch slots."""
        running_count = len(self._state.running)
        return max(self._state.max_concurrent_agents - running_count, 0)

    def _sort_issues(self, issues: List[Issue]) -> List[Issue]:
        """Sort issues by dispatch priority.

        Args:
            issues: List of issues to sort.

        Returns:
            Sorted list of issues.
        """
        return sorted(
            issues,
            key=lambda i: (
                i.priority if i.priority is not None else 999,
                i.created_at or datetime.max,
                i.identifier,
            )
        )

    def _dispatch_issue(self, issue: Issue, attempt: Optional[int]) -> None:
        """Dispatch an issue for processing.

        Args:
            issue: Issue to dispatch.
            attempt: Attempt number (None for first, int for retry).
        """
        self._state.claimed.add(issue.id)

        workspace = self._workspace_manager.ensure_workspace_exists(issue.identifier)

        entry = RunningEntry(
            issue_id=issue.id,
            issue_identifier=issue.identifier,
            issue_state=issue.state,
            workspace_path=workspace.path,
            started_at=datetime.utcnow(),
        )

        self._state.running[issue.id] = entry

        thread = threading.Thread(
            target=self._run_issue_worker,
            args=(issue, attempt, workspace.path),
            daemon=True,
        )
        thread.start()

        logger.info(
            "Issue dispatched",
            extra={
                'issue_id': issue.id,
                'issue_identifier': issue.identifier,
                'attempt': attempt,
            }
        )

    def _run_issue_worker(
        self,
        issue: Issue,
        attempt: Optional[int],
        workspace_path: str,
    ) -> None:
        """Worker thread to run issue processing.

        Args:
            issue: Issue to process.
            attempt: Attempt number.
            workspace_path: Workspace path.
        """
        try:
            phase = self._agent_runner.run_issue(
                issue,
                attempt=attempt,
                event_callback=self._handle_agent_event,
            )

            self._handle_worker_exit(issue, attempt, phase)

        except Exception as e:
            logger.error(f"Worker error: {e}", extra={'issue_id': issue.id})
            self._handle_worker_exit(issue, attempt, RunAttemptPhase.FAILED)

    def _handle_agent_event(self, event: AgentEvent) -> None:
        """Handle agent event from runner.

        Args:
            event: Agent event to process.
        """
        logger.debug(
            f"Agent event: {event.event}",
            extra={
                'session_id': event.session_id,
                'payload': event.payload,
            }
        )

        if event.usage:
            self._state.codex_totals['input_tokens'] += event.usage.get('input_tokens', 0)
            self._state.codex_totals['output_tokens'] += event.usage.get('output_tokens', 0)
            self._state.codex_totals['total_tokens'] += event.usage.get('total_tokens', 0)

    def _handle_worker_exit(
        self,
        issue: Issue,
        attempt: Optional[int],
        phase: RunAttemptPhase,
    ) -> None:
        """Handle worker exit.

        Args:
            issue: Issue that was processed.
            attempt: Attempt number.
            phase: Terminal phase.
        """
        if issue.id in self._state.running:
            del self._state.running[issue.id]

        self._state.completed.add(issue.id)

        if phase in (RunAttemptPhase.SUCCEEDED,):
            self._schedule_continuation_retry(issue)
        else:
            retry_attempt = (attempt or 0) + 1
            self._schedule_failure_retry(issue, retry_attempt, phase.name)

        logger.info(
            f"Worker exited",
            extra={
                'issue_id': issue.id,
                'issue_identifier': issue.identifier,
                'phase': phase.name,
            }
        )

    def _schedule_continuation_retry(self, issue: Issue) -> None:
        """Schedule short continuation retry after successful run.

        Args:
            issue: Issue to retry.
        """
        entry = RetryEntry(
            issue_id=issue.id,
            identifier=issue.identifier,
            attempt=1,
            due_at_ms=int(time.time() * 1000) + 1000,
            error=None,
        )

        self._state.retry_attempts[issue.id] = entry
        self._state.claimed.add(issue.id)

        logger.info(
            "Continuation retry scheduled",
            extra={'issue_id': issue.id, 'delay_ms': 1000},
        )

    def _schedule_failure_retry(
        self,
        issue: Issue,
        attempt: int,
        error: str,
    ) -> None:
        """Schedule exponential backoff retry after failure.

        Args:
            issue: Issue to retry.
            attempt: Attempt number.
            error: Error string.
        """
        delay_ms = min(10000 * (2 ** (attempt - 1)), self._config.agent_max_retry_backoff_ms)

        entry = RetryEntry(
            issue_id=issue.id,
            identifier=issue.identifier,
            attempt=attempt,
            due_at_ms=int(time.time() * 1000) + delay_ms,
            error=error,
        )

        self._state.retry_attempts[issue.id] = entry
        self._state.claimed.add(issue.id)

        logger.info(
            "Failure retry scheduled",
            extra={
                'issue_id': issue.id,
                'attempt': attempt,
                'delay_ms': delay_ms,
                'error': error,
            }
        )

    def _schedule_retry(self, entry: RunningEntry, reason: str) -> None:
        """Schedule retry for running entry.

        Args:
            entry: Running entry.
            reason: Retry reason.
        """
        retry_entry = RetryEntry(
            issue_id=entry.issue_id,
            identifier=entry.issue_identifier,
            attempt=1,
            due_at_ms=int(time.time() * 1000) + 1000,
            error=f"stall:{reason}",
        )

        self._state.retry_attempts[entry.issue_id] = retry_entry
        self._state.claimed.add(entry.issue_id)

    def _make_retry_entry(self, old: RetryEntry, codex_totals: Dict) -> RetryEntry:
        """Create new retry entry from old one.

        Args:
            old: Previous retry entry.
            codex_totals: Current totals.

        Returns:
            New retry entry.
        """
        return RetryEntry(
            issue_id=old.issue_id,
            identifier=old.identifier,
            attempt=old.attempt,
            due_at_ms=int(time.time() * 1000) + 1000,
            error=old.error,
        )

    def _terminate_workspace(self, entry: RunningEntry, reason: str) -> None:
        """Terminate workspace for entry.

        Args:
            entry: Running entry.
            reason: Termination reason.
        """
        try:
            self._workspace_manager.cleanup_workspace(
                entry.workspace_path,
                entry.issue_identifier,
            )
        except Exception as e:
            logger.error(f"Workspace cleanup failed: {e}")

    def _sanitize_key(self, identifier: str) -> str:
        """Sanitize issue identifier for workspace key."""
        import re
        return re.sub(r'[^A-Za-z0-9._-]', '_', identifier)

    def get_status(self) -> Dict:
        """Get current orchestrator status for observability.

        Returns:
            Dict with running, retrying, and aggregate stats.
        """
        return {
            'running': [
                {
                    'issue_id': e.issue_id,
                    'issue_identifier': e.issue_identifier,
                    'state': e.issue_state,
                    'session_id': e.session.session_id if e.session else None,
                    'turn_count': e.session.turn_count if e.session else 0,
                    'last_event': e.session.last_codex_event if e.session else None,
                }
                for e in self._state.running.values()
            ],
            'retrying': [
                {
                    'issue_id': r.issue_id,
                    'identifier': r.identifier,
                    'attempt': r.attempt,
                    'due_at_ms': r.due_at_ms,
                    'error': r.error,
                }
                for r in self._state.retry_attempts.values()
            ],
            'codex_totals': self._state.codex_totals,
            'rate_limits': self._state.codex_rate_limits,
        }