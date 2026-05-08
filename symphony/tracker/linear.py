"""Linear Tracker Client - Reference implementation."""
from typing import List, Dict, Optional

from symphony.tracker.base import (
    IssueTrackerClient,
    TrackerError,
    TrackerRequestError,
    TrackerStatusError,
    MissingTrackerApiKey,
)
from symphony.types import ServiceConfig, Issue, BlockerRef


LINEAR_GRAPHQL_ENDPOINT = "https://api.linear.app/graphql"
DEFAULT_PAGE_SIZE = 50


class LinearTrackerClient(IssueTrackerClient):
    """Linear issue tracker client."""

    def __init__(
        self,
        api_key: str,
        project_slug: str,
        endpoint: str = LINEAR_GRAPHQL_ENDPOINT,
        active_states: Optional[List[str]] = None,
        terminal_states: Optional[List[str]] = None,
    ):
        self._api_key = api_key
        self._project_slug = project_slug
        self._endpoint = endpoint
        self._active_states = active_states or ["Todo", "In Progress"]
        self._terminal_states = terminal_states or ["Closed", "Cancelled", "Canceled", "Duplicate", "Done"]

    @classmethod
    def from_config(cls, config: ServiceConfig) -> 'LinearTrackerClient':
        return cls(
            api_key=config.tracker_api_key,
            project_slug=config.tracker_project_slug,
            endpoint=config.tracker_endpoint,
            active_states=config.tracker_active_states,
            terminal_states=config.tracker_terminal_states,
        )

    def _execute_graphql(self, query: str, variables: Optional[Dict] = None) -> Dict:
        """Execute GraphQL query against Linear API."""
        import requests

        if not self._api_key or self._api_key.startswith('$'):
            raise MissingTrackerApiKey("Linear API key is required")

        try:
            response = requests.post(
                self._endpoint,
                headers={
                    "Authorization": self._api_key,
                    "Content-Type": "application/json",
                },
                json={"query": query, "variables": variables or {}},
                timeout=30,
            )
        except requests.RequestException as e:
            raise TrackerRequestError(f"Linear API request failed: {e}", cause=e)

        if response.status_code != 200:
            raise TrackerStatusError(response.status_code, f"Linear API error: {response.text}")

        data = response.json()
        if "errors" in data:
            from symphony.tracker.base import TrackerGraphQLError
            raise TrackerGraphQLError(data["errors"])

        return data.get("data", {})

    def _normalize_issue(self, node: Dict) -> Issue:
        """Convert Linear GraphQL node to normalized Issue."""
        labels = []
        if "labels" in node and node["labels"]:
            labels = [lb["name"].lower() for lb in node["labels"].get("nodes", [])]

        blocked_by = []
        for relation in node.get("blockedBy", {}).get("nodes", []):
            if relation and relation.get("blockedBy"):
                blocker = relation["blockedBy"]
                blocked_by.append(BlockerRef(
                    id=blocker.get("id"),
                    identifier=blocker.get("identifier"),
                    state=blocker.get("state"),
                ))

        priority = None
        if "priority" in node and node["priority"]:
            try:
                priority = int(node["priority"])
            except (ValueError, TypeError):
                pass

        from datetime import datetime
        created_at = None
        if "createdAt" in node and node["createdAt"]:
            try:
                created_at = datetime.fromisoformat(node["createdAt"].replace("Z", "+00:00"))
            except (ValueError, TypeError):
                pass

        updated_at = None
        if "updatedAt" in node and node["updatedAt"]:
            try:
                updated_at = datetime.fromisoformat(node["updatedAt"].replace("Z", "+00:00"))
            except (ValueError, TypeError):
                pass

        return Issue(
            id=node.get("id", ""),
            identifier=node.get("identifier", ""),
            title=node.get("title", "Untitled"),
            description=node.get("description"),
            priority=priority,
            state=node.get("state", {}).get("name", ""),
            branch_name=node.get("branchName"),
            url=node.get("url"),
            labels=labels,
            blocked_by=blocked_by,
            created_at=created_at,
            updated_at=updated_at,
        )

    def fetch_candidate_issues(self) -> List[Issue]:
        """Fetch issues in active states for project."""
        active_states_str = ", ".join([f'"{s}"' for s in self._active_states])

        query = f"""
        query($projectSlug: String!) {{
          project(slugId: $projectSlug) {{
            issues(
              filter: {{
                state: {{ name: {{ in: [{active_states_str}] }} }}
              }}
              first: 50
            ) {{
              nodes {{
                id
                identifier
                title
                description
                state {{ name }}
                branchName
                url
                priority
                createdAt
                updatedAt
                labels(first: 20) {{
                  nodes {{ name }}
                }}
                blockedBy {{
                  nodes {{
                    blockedBy {{
                      id
                      identifier
                      state {{ name }}
                    }}
                  }}
                }}
              }}
              pageInfo {{ hasNextPage endCursor }}
            }}
          }}
        }}
        """

        try:
            data = self._execute_graphql(query, {"projectSlug": self._project_slug})
        except TrackerError:
            raise
        except Exception as e:
            raise TrackerRequestError(f"Failed to fetch candidate issues: {e}", cause=e)

        issues = []
        project = data.get("project")
        if not project:
            return issues

        for node in project.get("issues", {}).get("nodes", []):
            issue = self._normalize_issue(node)
            issues.append(issue)

        return issues

    def fetch_issues_by_states(self, state_names: List[str]) -> List[Issue]:
        """Fetch issues by states for terminal cleanup."""
        return []

    def fetch_issue_states_by_ids(self, issue_ids: List[str]) -> Dict[str, str]:
        """Fetch current states for specific issues."""
        if not issue_ids:
            return {}

        query = """
        query($ids: [ID!]!) {
          nodes(ids: $ids) {
            ... on Issue {
              id
              state { name }
            }
          }
        }
        """

        try:
            data = self._execute_graphql(query, {"ids": issue_ids})
        except Exception:
            return {}

        states = {}
        for node in data.get("nodes", []):
            if node and "state" in node:
                states[node["id"]] = node["state"].get("name", "")

        return states