"""Core domain types for Symphony."""
from dataclasses import dataclass, field
from datetime import datetime
from typing import Optional, List, Dict, Any
from enum import Enum


class IssueState(str):
    """Normalized issue state values."""
    pass


class OrchestratorState(Enum):
    """Internal orchestration states for issues."""
    UNCLAIMED = "unclaimed"
    CLAIMED = "claimed"
    RUNNING = "running"
    RETRY_QUEUED = "retry_queued"
    RELEASED = "released"


class RunAttemptPhase(Enum):
    """Run attempt lifecycle phases."""
    PREPARING_WORKSPACE = "preparing_workspace"
    BUILDING_PROMPT = "building_prompt"
    LAUNCHING_AGENT_PROCESS = "launching_agent_process"
    INITIALIZING_SESSION = "initializing_session"
    STREAMING_TURN = "streaming_turn"
    FINISHING = "finishing"
    SUCCEEDED = "succeeded"
    FAILED = "failed"
    TIMED_OUT = "timed_out"
    STALLED = "stalled"
    CANCELED_BY_RECONCILIATION = "canceled_by_reconciliation"


@dataclass
class BlockerRef:
    """Reference to a blocking issue."""
    id: Optional[str] = None
    identifier: Optional[str] = None
    state: Optional[str] = None


@dataclass
class Issue:
    """Normalized issue record."""
    id: str
    identifier: str
    title: str
    description: Optional[str] = None
    priority: Optional[int] = None
    state: str = ""
    branch_name: Optional[str] = None
    url: Optional[str] = None
    labels: List[str] = field(default_factory=list)
    blocked_by: List[BlockerRef] = field(default_factory=list)
    created_at: Optional[datetime] = None
    updated_at: Optional[datetime] = None

    def is_terminal(self, terminal_states: List[str]) -> bool:
        """Check if issue is in a terminal state."""
        return self.state.lower() in [s.lower() for s in terminal_states]

    def is_active(self, active_states: List[str]) -> bool:
        """Check if issue is in an active state."""
        return self.state.lower() in [s.lower() for s in active_states]

    def has_non_terminal_blockers(self) -> bool:
        """Check if any blockers are not in terminal states."""
        for blocker in self.blocked_by:
            if blocker.state and blocker.state.lower() not in ['closed', 'cancelled', 'canceled', 'duplicate', 'done']:
                return True
        return False


@dataclass
class WorkflowDefinition:
    """Parsed WORKFLOW.md payload."""
    config: Dict[str, Any]
    prompt_template: str


@dataclass
class Workspace:
    """Filesystem workspace assigned to an issue."""
    path: str
    workspace_key: str
    created_now: bool = False


@dataclass
class RunAttempt:
    """One execution attempt for one issue."""
    issue_id: str
    issue_identifier: str
    attempt: Optional[int] = None
    workspace_path: str = ""
    started_at: Optional[datetime] = None
    status: RunAttemptPhase = RunAttemptPhase.PREPARING_WORKSPACE
    error: Optional[str] = None


@dataclass
class LiveSession:
    """State tracked while coding agent subprocess is running."""
    session_id: str
    thread_id: str
    turn_id: str
    codex_app_server_pid: Optional[str] = None
    last_codex_event: Optional[str] = None
    last_codex_timestamp: Optional[datetime] = None
    last_codex_message: Optional[str] = None
    codex_input_tokens: int = 0
    codex_output_tokens: int = 0
    codex_total_tokens: int = 0
    last_reported_input_tokens: int = 0
    last_reported_output_tokens: int = 0
    last_reported_total_tokens: int = 0
    turn_count: int = 0


@dataclass
class RetryEntry:
    """Scheduled retry state for an issue."""
    issue_id: str
    identifier: str
    attempt: int
    due_at_ms: int
    timer_handle: Any = None
    error: Optional[str] = None


@dataclass
class RunningEntry:
    """Active run tracking entry."""
    issue_id: str
    issue_identifier: str
    issue_state: str
    workspace_path: str
    started_at: datetime
    session: Optional[LiveSession] = None


@dataclass
class OrchestratorRuntimeState:
    """Single authoritative in-memory state owned by orchestrator."""
    poll_interval_ms: int = 30000
    max_concurrent_agents: int = 10
    running: Dict[str, RunningEntry] = field(default_factory=dict)
    claimed: set = field(default_factory=set)
    retry_attempts: Dict[str, RetryEntry] = field(default_factory=dict)
    completed: set = field(default_factory=set)
    codex_totals: Dict[str, int] = field(default_factory=lambda: {
        "input_tokens": 0,
        "output_tokens": 0,
        "total_tokens": 0,
        "seconds_running": 0
    })
    codex_rate_limits: Optional[Dict] = None


@dataclass
class ServiceConfig:
    """Typed runtime configuration derived from workflow definition."""
    tracker_kind: str = "github"
    tracker_endpoint: str = "https://api.github.com/graphql"
    tracker_api_key: str = ""
    tracker_project_slug: str = ""
    tracker_active_states: List[str] = field(default_factory=lambda: ["Todo", "In Progress"])
    tracker_terminal_states: List[str] = field(default_factory=lambda: ["Closed", "Cancelled", "Canceled", "Duplicate", "Done"])

    polling_interval_ms: int = 30000

    workspace_root: str = ""

    hooks_after_create: Optional[str] = None
    hooks_before_run: Optional[str] = None
    hooks_after_run: Optional[str] = None
    hooks_before_remove: Optional[str] = None
    hooks_timeout_ms: int = 60000

    agent_max_concurrent_agents: int = 10
    agent_max_turns: int = 20
    agent_max_retry_backoff_ms: int = 300000
    agent_max_concurrent_agents_by_state: Dict[str, int] = field(default_factory=dict)

    codex_command: str = "codex app-server"
    codex_approval_policy: str = "AskForApproval"
    codex_thread_sandbox: str = "sandbox"
    codex_turn_sandbox_policy: str = "allow"
    codex_turn_timeout_ms: int = 3600000
    codex_read_timeout_ms: int = 5000
    codex_stall_timeout_ms: int = 300000

    server_port: Optional[int] = None


class WorkflowError(Exception):
    """Base workflow error."""
    pass


class MissingWorkflowFile(WorkflowError):
    """Workflow file not found."""
    pass


class WorkflowParseError(WorkflowError):
    """Failed to parse workflow file."""
    pass


class WorkflowFrontMatterNotAMap(WorkflowError):
    """YAML front matter is not a map/object."""
    pass


class TemplateParseError(WorkflowError):
    """Template parse error during prompt rendering."""
    pass


class TemplateRenderError(WorkflowError):
    """Template render error - unknown variable/filter."""
    pass