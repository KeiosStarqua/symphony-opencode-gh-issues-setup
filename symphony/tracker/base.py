"""Issue Tracker Client - Abstract interface and error types."""
from abc import ABC, abstractmethod
from typing import List, Optional, Dict, Any

from symphony.types import Issue


class TrackerError(Exception):
    """Base tracker error."""
    pass


class UnsupportedTrackerKind(TrackerError):
    """Requested tracker kind is not supported."""
    pass


class MissingTrackerApiKey(TrackerError):
    """Tracker API key is missing."""
    pass


class MissingTrackerProjectSlug(TrackerError):
    """Tracker project slug is missing."""
    pass


class TrackerRequestError(TrackerError):
    """Transport failure during tracker request."""
    def __init__(self, message: str, cause: Optional[Exception] = None):
        super().__init__(message)
        self.cause = cause


class TrackerStatusError(TrackerError):
    """Non-200 HTTP status from tracker."""
    def __init__(self, status_code: int, message: str):
        super().__init__(message)
        self.status_code = status_code


class TrackerGraphQLError(TrackerError):
    """GraphQL errors returned by tracker."""
    def __init__(self, errors: List[Dict[str, Any]]):
        super().__init__(f"GraphQL errors: {[e.get('message') for e in errors]}")
        self.errors = errors


class TrackerPayloadError(TrackerError):
    """Unexpected payload structure from tracker."""
    pass


class TrackerPaginationError(TrackerError):
    """Pagination integrity error."""
    pass


class IssueTrackerClient(ABC):
    """Abstract interface for issue tracker clients."""

    @abstractmethod
    def fetch_candidate_issues(self) -> List[Issue]:
        """Fetch issues in active states for configured project.

        Returns:
            List of normalized Issue objects.

        Raises:
            TrackerError subclasses on failure.
        """
        pass

    @abstractmethod
    def fetch_issues_by_states(self, state_names: List[str]) -> List[Issue]:
        """Fetch issues by their states (for startup terminal cleanup).

        Args:
            state_names: List of state names to filter by.

        Returns:
            List of normalized Issue objects.
        """
        pass

    @abstractmethod
    def fetch_issue_states_by_ids(self, issue_ids: List[str]) -> Dict[str, str]:
        """Fetch current states for specific issue IDs (for reconciliation).

        Args:
            issue_ids: List of issue IDs to fetch.

        Returns:
            Dict mapping issue_id to current state name.
        """
        pass