"""Config Layer - Typed getters for workflow configuration with defaults and env resolution."""
import os
import re
from pathlib import Path
from typing import Any, Dict, List, Optional

from symphony.types import ServiceConfig, WorkflowDefinition


class ConfigLayer:
    """Typed configuration getter with defaults and environment variable resolution."""

    DEFAULT_WORKSPACE_ROOT = os.path.join(os.pathsep.join(os.environ.get('TMPDIR', '/tmp').split(os.pathsep)[:1]), 'symphony_workspaces')

    def __init__(self, workflow: WorkflowDefinition, workflow_path: Optional[str] = None):
        """Initialize config layer from workflow definition.

        Args:
            workflow: Parsed workflow definition.
            workflow_path: Path to workflow file for relative path resolution.
        """
        self._workflow = workflow
        self._config = workflow.config
        self._workflow_dir = Path(workflow_path).parent if workflow_path else Path.cwd()

    def _resolve_env_var(self, value: str) -> str:
        """Resolve $VAR_NAME environment variable indirection.

        Args:
            value: String that may contain $VAR_NAME pattern.

        Returns:
            Resolved string with env vars expanded.
        """
        if not isinstance(value, str):
            return value

        pattern = r'\$\{?([A-Za-z_][A-Za-z0-9_]*)\}?'
        matches = re.findall(pattern, value)

        for var_name in matches:
            env_val = os.environ.get(var_name, '')
            if env_val:
                value = value.replace(f'${var_name}', env_val)
                value = value.replace(f'${{{var_name}}}', env_val)

        return value

    def _expand_path(self, path: str) -> str:
        """Expand ~ and resolve relative paths.

        Args:
            path: Path string that may contain ~ or env vars.

        Returns:
            Normalized absolute path.
        """
        path = self._resolve_env_var(path)

        path = os.path.expanduser(path)

        if not os.path.isabs(path):
            path = str(self._workflow_dir / path)

        return os.path.normpath(os.path.abspath(path))

    def _get_str(self, *keys: str, default: Optional[str] = None) -> Optional[str]:
        """Get string config value with env resolution."""
        value = self._get_nested(*keys)
        if value is None:
            return default
        if isinstance(value, str):
            return self._resolve_env_var(value)
        return str(value)

    def _get_int(self, *keys: str, default: Optional[int] = None) -> Optional[int]:
        """Get integer config value with validation."""
        value = self._get_nested(*keys)
        if value is None:
            return default
        try:
            return int(value)
        except (ValueError, TypeError):
            return default

    def _get_list(self, *keys: str, default: Optional[List] = None) -> List:
        """Get list config value."""
        value = self._get_nested(*keys)
        if value is None:
            return default or []
        if isinstance(value, list):
            return value
        return [value]

    def _get_nested(self, *keys: str) -> Any:
        """Get nested config value by dot-separated or multiple keys."""
        current = self._config
        for key in keys:
            if isinstance(current, dict):
                current = current.get(key)
            else:
                return None
            if current is None:
                return None
        return current

    def _get_dict(self, *keys: str, default: Optional[Dict] = None) -> Dict:
        """Get dict config value."""
        value = self._get_nested(*keys)
        if value is None:
            return default or {}
        if isinstance(value, dict):
            return value
        return default or {}

    def to_service_config(self) -> ServiceConfig:
        """Convert workflow config to typed ServiceConfig.

        Returns:
            ServiceConfig with all typed fields and applied defaults.
        """
        config = ServiceConfig()

        tracker = self._get_dict('tracker')
        config.tracker_kind = tracker.get('kind', 'github')
        config.tracker_endpoint = tracker.get('endpoint', 'https://api.github.com/graphql')
        config.tracker_api_key = self._resolve_env_var(tracker.get('api_key', ''))
        config.tracker_project_slug = tracker.get('project_slug', '')
        config.tracker_active_states = tracker.get('active_states', ['Todo', 'In Progress'])
        config.tracker_terminal_states = tracker.get('terminal_states', ['Closed', 'Cancelled', 'Canceled', 'Duplicate', 'Done'])

        polling = self._get_dict('polling')
        config.polling_interval_ms = self._get_int('polling', 'interval_ms', default=30000)

        workspace = self._get_dict('workspace')
        default_root = os.environ.get('SYMPHONY_WORKSPACE_ROOT', self.DEFAULT_WORKSPACE_ROOT)
        workspace_root = workspace.get('root', default_root)
        config.workspace_root = self._expand_path(workspace_root)

        hooks = self._get_dict('hooks')
        config.hooks_after_create = hooks.get('after_create')
        config.hooks_before_run = hooks.get('before_run')
        config.hooks_after_run = hooks.get('after_run')
        config.hooks_before_remove = hooks.get('before_remove')
        config.hooks_timeout_ms = self._get_int('hooks', 'timeout_ms', default=60000)

        agent = self._get_dict('agent')
        config.agent_max_concurrent_agents = self._get_int('agent', 'max_concurrent_agents', default=10)
        config.agent_max_turns = self._get_int('agent', 'max_turns', default=20)
        config.agent_max_retry_backoff_ms = self._get_int('agent', 'max_retry_backoff_ms', default=300000)

        max_by_state = {}
        raw_state_limits = agent.get('max_concurrent_agents_by_state', {})
        if isinstance(raw_state_limits, dict):
            for state, limit in raw_state_limits.items():
                try:
                    limit_val = int(limit)
                    if limit_val > 0:
                        max_by_state[state.lower()] = limit_val
                except (ValueError, TypeError):
                    continue
        config.agent_max_concurrent_agents_by_state = max_by_state

        codex = self._get_dict('codex')
        config.codex_command = codex.get('command', 'codex app-server')
        config.codex_approval_policy = codex.get('approval_policy', 'AskForApproval')
        config.codex_thread_sandbox = codex.get('thread_sandbox', 'sandbox')
        config.codex_turn_sandbox_policy = codex.get('turn_sandbox_policy', 'allow')
        config.codex_turn_timeout_ms = self._get_int('codex', 'turn_timeout_ms', default=3600000)
        config.codex_read_timeout_ms = self._get_int('codex', 'read_timeout_ms', default=5000)
        config.codex_stall_timeout_ms = self._get_int('codex', 'stall_timeout_ms', default=300000)

        server = self._get_dict('server')
        if 'port' in server:
            try:
                config.server_port = int(server['port'])
            except (ValueError, TypeError):
                config.server_port = None

        return config


def validate_config(config: ServiceConfig) -> List[str]:
    """Validate service config for dispatch preflight.

    Args:
        config: ServiceConfig to validate.

    Returns:
        List of validation error messages. Empty if valid.
    """
    errors = []

    if not config.tracker_kind:
        errors.append("tracker.kind is required")

    if not config.tracker_api_key:
        errors.append("tracker.api_key is required after $ resolution")

    if config.tracker_kind == 'github' and not config.tracker_project_slug:
        errors.append("tracker.project_slug is required for github tracker")

    if config.tracker_kind == 'linear' and not config.tracker_project_slug:
        errors.append("tracker.project_slug is required for linear tracker")

    if not config.codex_command:
        errors.append("codex.command is required and must be non-empty")

    if config.hooks_timeout_ms <= 0:
        errors.append("hooks.timeout_ms must be positive")

    if config.agent_max_turns <= 0:
        errors.append("agent.max_turns must be positive")

    return errors