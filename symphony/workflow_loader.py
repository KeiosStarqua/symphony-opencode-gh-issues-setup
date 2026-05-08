"""Workflow Loader - Reads and parses WORKFLOW.md."""
import os
import re
from typing import Tuple, Optional

import yaml

from symphony.types import (
    WorkflowDefinition,
    MissingWorkflowFile,
    WorkflowParseError,
    WorkflowFrontMatterNotAMap,
)


def load_workflow(workflow_path: Optional[str] = None) -> WorkflowDefinition:
    """Load and parse WORKFLOW.md file.

    Args:
        workflow_path: Explicit path to workflow file. If None, uses WORKFLOW.md in cwd.

    Returns:
        WorkflowDefinition with config dict and prompt_template string.

    Raises:
        MissingWorkflowFile: If file cannot be read.
        WorkflowParseError: If YAML parsing fails.
        WorkflowFrontMatterNotAMap: If front matter is not a map.
    """
    if workflow_path is None:
        workflow_path = os.path.join(os.getcwd(), "WORKFLOW.md")

    if not os.path.exists(workflow_path):
        raise MissingWorkflowFile(f"Workflow file not found: {workflow_path}")

    try:
        with open(workflow_path, 'r', encoding='utf-8') as f:
            content = f.read()
    except IOError as e:
        raise MissingWorkflowFile(f"Failed to read workflow file: {e}")

    config, prompt_template = parse_workflow_content(content)
    return WorkflowDefinition(config=config, prompt_template=prompt_template)


def parse_workflow_content(content: str) -> Tuple[dict, str]:
    """Parse workflow content into config and prompt template.

    Args:
        content: Raw file content.

    Returns:
        Tuple of (config dict, prompt_template string).

    Raises:
        WorkflowParseError: If YAML parsing fails.
        WorkflowFrontMatterNotAMap: If front matter is not a map.
    """
    config = {}
    prompt_body = content

    if content.startswith('---'):
        parts = content.split('---', 2)
        if len(parts) >= 3:
            front_matter = parts[1].strip()
            prompt_body = parts[2].strip()

            try:
                config = yaml.safe_load(front_matter)
            except yaml.YAMLError as e:
                raise WorkflowParseError(f"Failed to parse YAML front matter: {e}")

            if config is None:
                config = {}
            elif not isinstance(config, dict):
                raise WorkflowFrontMatterNotAMap("YAML front matter must be a map/object")

    return config, prompt_body.strip()


def sanitize_workspace_key(identifier: str) -> str:
    """Sanitize issue identifier for use as workspace directory name.

    Args:
        identifier: Human-readable issue key (e.g., "ABC-123").

    Returns:
        Sanitized string with only [A-Za-z0-9._-] allowed.
    """
    return re.sub(r'[^A-Za-z0-9._-]', '_', identifier)