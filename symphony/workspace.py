"""Workspace Manager - Creates/manages per-issue workspaces and runs hooks."""
import os
import shutil
import subprocess
import logging
from pathlib import Path
from typing import Optional, Tuple

from symphony.types import ServiceConfig, Workspace
from symphony.workflow_loader import sanitize_workspace_key


logger = logging.getLogger(__name__)


class WorkspaceManager:
    """Manages per-issue workspace lifecycle and hooks."""

    def __init__(self, config: ServiceConfig):
        """Initialize workspace manager.

        Args:
            config: Service configuration with workspace and hooks settings.
        """
        self._config = config
        self._workspace_root = config.workspace_root

    def ensure_workspace_exists(self, issue_identifier: str) -> Workspace:
        """Create or reuse workspace for issue.

        Args:
            issue_identifier: Human-readable issue key (e.g., "ABC-123").

        Returns:
            Workspace object with path and metadata.

        Raises:
            OSError: If workspace creation fails.
        """
        workspace_key = sanitize_workspace_key(issue_identifier)
        workspace_path = os.path.join(self._workspace_root, workspace_key)

        created_now = False

        if not os.path.exists(workspace_path):
            os.makedirs(workspace_path, exist_ok=True)
            created_now = True

            if self._config.hooks_after_create:
                self._run_hook(
                    'after_create',
                    workspace_path,
                    self._config.hooks_after_create,
                )
        else:
            pass

        return Workspace(
            path=workspace_path,
            workspace_key=workspace_key,
            created_now=created_now,
        )

    def _run_hook(
        self,
        hook_name: str,
        workspace_path: str,
        script: str,
    ) -> None:
        """Run a workspace hook script.

        Args:
            hook_name: Name of hook for logging.
            workspace_path: Workspace directory for cwd.
            script: Shell script to execute.

        Raises:
            OSError: If hook execution fails (for fatal hooks).
        """
        logger.info(
            "Running hook",
            extra={
                "hook": hook_name,
                "workspace": workspace_path,
            }
        )

        try:
            result = subprocess.run(
                ['bash', '-lc', script],
                cwd=workspace_path,
                capture_output=True,
                text=True,
                timeout=self._config.hooks_timeout_ms / 1000,
            )

            if result.returncode != 0:
                logger.warning(
                    f"Hook {hook_name} failed with exit code {result.returncode}",
                    extra={
                        "hook": hook_name,
                        "workspace": workspace_path,
                        "stdout": result.stdout,
                        "stderr": result.stderr,
                    }
                )
                if hook_name in ('after_create', 'before_run'):
                    raise OSError(f"Hook {hook_name} failed: {result.stderr}")
        except subprocess.TimeoutExpired:
            logger.error(
                f"Hook {hook_name} timed out after {self._config.hooks_timeout_ms}ms",
                extra={
                    "hook": hook_name,
                    "workspace": workspace_path,
                }
            )
            if hook_name in ('after_create', 'before_run'):
                raise OSError(f"Hook {hook_name} timed out")
        except Exception as e:
            logger.error(
                f"Hook {hook_name} execution failed: {e}",
                extra={
                    "hook": hook_name,
                    "workspace": workspace_path,
                }
            )
            if hook_name in ('after_create', 'before_run'):
                raise

    def run_before_run_hook(self, workspace_path: str) -> None:
        """Run before_run hook if configured.

        Args:
            workspace_path: Workspace directory path.
        """
        if self._config.hooks_before_run:
            self._run_hook('before_run', workspace_path, self._config.hooks_before_run)

    def run_after_run_hook(self, workspace_path: str) -> None:
        """Run after_run hook if configured (failures logged but ignored).

        Args:
            workspace_path: Workspace directory path.
        """
        if self._config.hooks_after_run:
            try:
                self._run_hook('after_run', workspace_path, self._config.hooks_after_run)
            except Exception as e:
                logger.warning(f"after_run hook failed (ignored): {e}")

    def cleanup_workspace(self, workspace_path: str, issue_identifier: str) -> None:
        """Clean up workspace for terminal issue.

        Args:
            workspace_path: Path to workspace directory.
            issue_identifier: For logging context.
        """
        if not os.path.exists(workspace_path):
            return

        if self._config.hooks_before_remove:
            try:
                self._run_hook('before_remove', workspace_path, self._config.hooks_before_remove)
            except Exception as e:
                logger.warning(f"before_remove hook failed (ignored): {e}")

        try:
            shutil.rmtree(workspace_path)
            logger.info(
                f"Workspace removed",
                extra={
                    "workspace_path": workspace_path,
                    "issue_identifier": issue_identifier,
                }
            )
        except Exception as e:
            logger.error(
                f"Failed to remove workspace: {e}",
                extra={
                    "workspace_path": workspace_path,
                    "issue_identifier": issue_identifier,
                }
            )

    def validate_workspace_safety(self, workspace_path: str) -> bool:
        """Validate workspace is within workspace root.

        Args:
            workspace_path: Path to validate.

        Returns:
            True if path is safe, False otherwise.
        """
        abs_root = os.path.abspath(self._workspace_root)
        abs_path = os.path.abspath(workspace_path)

        return abs_path.startswith(abs_root + os.sep) or abs_path == abs_root