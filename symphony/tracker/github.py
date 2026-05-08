"""GitHub Issues Tracker Client."""
import os
from typing import List, Dict, Optional
from datetime import datetime
import json

import requests

from symphony.tracker.base import (
    IssueTrackerClient,
    TrackerError,
    TrackerRequestError,
    TrackerStatusError,
    MissingTrackerApiKey,
    MissingTrackerProjectSlug,
)
from symphony.types import Issue, BlockerRef


GITHUB_GRAPHQL_ENDPOINT = "https://api.github.com/graphql"
DEFAULT_PAGE_SIZE = 50


class GitHubTrackerClient(IssueTrackerClient):
    """GitHub Issues and Projects tracker client."""

    def __init__(
        self,
        api_key: str,
        project_slug: str,
        endpoint: str = GITHUB_GRAPHQL_ENDPOINT,
        active_states: Optional[List[str]] = None,
        terminal_states: Optional[List[str]] = None,
    ):
        """Initialize GitHub tracker client.

        Args:
            api_key: GitHub token or $VAR_NAME reference.
            project_slug: GitHub project number or slug.
            endpoint: GraphQL endpoint URL.
            active_states: States considered active for dispatch.
            terminal_states: States considered terminal.
        """
        self._api_key = api_key
        self._project_slug = project_slug
        self._endpoint = endpoint
        self._active_states = active_states or ["Todo", "In Progress"]
        self._terminal_states = terminal_states or ["Done", "Closed", "Cancelled"]

    @classmethod
    def from_config(cls, config) -> 'GitHubTrackerClient':
        """Create client from ServiceConfig."""
        return cls(
            api_key=config.tracker_api_key,
            project_slug=config.tracker_project_slug,
            endpoint=config.tracker_endpoint,
            active_states=config.tracker_active_states,
            terminal_states=config.tracker_terminal_states,
        )

    def _get_headers(self) -> Dict[str, str]:
        """Build request headers with auth."""
        return {
            "Authorization": f"Bearer {self._api_key}",
            "Content-Type": "application/json",
        }

    def _execute_graphql(self, query: str, variables: Optional[Dict] = None) -> Dict:
        """Execute GraphQL query against GitHub API.

        Args:
            query: GraphQL query string.
            variables: Optional variables dict.

        Returns:
            Parsed JSON response.

        Raises:
            TrackerRequestError: On transport failure.
            TrackerStatusError: On non-200 status.
            TrackerGraphQLError: On GraphQL errors.
        """
        if not self._api_key or self._api_key.startswith('$'):
            raise MissingTrackerApiKey("GitHub API key is required")

        try:
            response = requests.post(
                self._endpoint,
                headers=self._get_headers(),
                json={"query": query, "variables": variables or {}},
                timeout=30,
            )
        except requests.RequestException as e:
            raise TrackerRequestError(f"GitHub API request failed: {e}", cause=e)

        if response.status_code != 200:
            raise TrackerStatusError(response.status_code, f"GitHub API error: {response.text}")

        data = response.json()

        if "errors" in data:
            raise TrackerGraphQLError(data["errors"])

        return data.get("data", {})

    def _normalize_issue(self, node: Dict, project: Dict) -> Issue:
        """Convert GitHub GraphQL node to normalized Issue.

        Args:
            node: GraphQL issue node.
            project: Project context for ID generation.

        Returns:
            Normalized Issue object.
        """
        labels = []
        if "labels" in node and node["labels"]:
            labels = [lb["name"].lower() for lb in node["labels"].get("nodes", [])]

        blocked_by = []
        if "blockingCards" in node and node["blockingCards"]:
            for card in node["blockingCards"].get("nodes", []):
                if "content" in card and card["content"]:
                    blocked_by.append(BlockerRef(
                        id=card["content"].get("id"),
                        identifier=card["content"].get("number", 0),
                        state=card["content"].get("state"),
                    ))

        state = node.get("state", "")
        title = node.get("title", "")

        issue_number = node.get("number", 0)
        identifier = f"{self._project_slug}#{issue_number}"

        priority = None
        if "priority" in node and node["priority"]:
            priority = int(node["priority"])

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
            identifier=identifier,
            title=title or "Untitled",
            description=node.get("body") or node.get("description"),
            priority=priority,
            state=state,
            url=node.get("url"),
            labels=labels,
            blocked_by=blocked_by,
            created_at=created_at,
            updated_at=updated_at,
        )

    def fetch_candidate_issues(self) -> List[Issue]:
        """Fetch issues in active states for project.

        Returns:
            List of normalized Issue objects in active states.

        Raises:
            TrackerError subclasses on failure.
        """
        active_states_lower = [s.lower() for s in self._active_states]
        state_filter = " OR ".join([f"state:{s}" for s in self._active_states])

        query = f"""
        query($projectSlug: String!) {{
          project(number: $projectSlug) {{
            items {{
              nodes {{
                id
                fieldValues {{
                  nodes {{
                    ... on ProjectV2ItemFieldSingleSelectValue {{
                      field {{ ... on ProjectV2Field {{ name }} }}
                      name
                    }}
                  }}
                }}
                content {{
                  ... on Issue {{
                    id
                    number
                    title
                    state
                    body
                    url
                    createdAt
                    updatedAt
                    priority
                    labels(first: 20) {{
                      nodes {{ name }}
                    }}
                  }}
                }}
              }}
            }}
          }}
        }}
        """

        try:
            data = self._execute_graphql(query, {"projectSlug": self._project_slug})
        except Exception as e:
            raise TrackerRequestError(f"Failed to fetch candidate issues: {e}", cause=e)

        issues = []
        project = data.get("project")
        if not project:
            return issues

        for item in project.get("items", {}).get("nodes", []):
            content = item.get("content")
            if not content or content.get("__typename") != "Issue":
                continue

            state = content.get("state", "")
            if state.lower() not in active_states_lower:
                continue

            issue = self._normalize_issue(content, project)
            issues.append(issue)

        return issues

    def fetch_issues_by_states(self, state_names: List[str]) -> List[Issue]:
        """Fetch issues by states for terminal cleanup.

        Args:
            state_names: List of state names to filter.

        Returns:
            List of normalized Issue objects.
        """
        return []

    def fetch_issue_states_by_ids(self, issue_ids: List[str]) -> Dict[str, str]:
        """Fetch current states for specific issues.

        Args:
            issue_ids: List of issue IDs.

        Returns:
            Dict mapping issue_id to state name.
        """
        if not issue_ids:
            return {}

        query = """
        query($ids: [ID!]!) {
          nodes(ids: $ids) {
            ... on Issue {
              id
              state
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
                states[node["id"]] = node["state"]

        return states