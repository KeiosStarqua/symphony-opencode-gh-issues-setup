# Symphony

Symphony turns project work into isolated, autonomous implementation runs, allowing teams to manage work instead of supervising coding agents.

This is a Python implementation of Symphony, designed to work with GitHub Issues and Projects.

## Overview

Symphony monitors your GitHub Issues and Projects for work and spawns autonomous coding agents to handle tasks. The agents complete the work and provide proof of work: CI status, PR review feedback, and more. When accepted, the agents land the PR safely.

Symphony works best in codebases that have adopted [harness engineering](https://openai.com/index/harness-engineering/).

## Features

- **Autonomous Agent Execution**: Spawns coding agents to handle issues without supervision
- **GitHub Integration**: Works with GitHub Issues and Projects
- **Concurrent Agent Management**: Run multiple agents in parallel with configurable limits
- **Workspace Isolation**: Each issue gets its own isolated workspace
- **Retry Logic**: Automatic retry with exponential backoff for failed tasks
- **Progress Tracking**: Track agent runs, token usage, and completion status
- **Flexible Hooks**: Execute scripts at various lifecycle points

## Requirements

- Python >= 3.9
- GitHub API token with appropriate permissions
- A `WORKFLOW.md` file defining your workflow

## Installation

```bash
pip install -e .
```

## Configuration

Symphony requires a `WORKFLOW.md` file in your project root. See `WORKFLOW.md.example` for a template.

### Required Configuration

```yaml
tracker:
  kind: github
  project_slug: owner/project-number
  api_key: your-github-token
  active_states:
    - Todo
    - In Progress
  terminal_states:
    - Closed
    - Cancelled
    - Done

agent:
  max_concurrent_agents: 5
  command: codex app-server
```

### Optional Configuration

- `polling_interval_ms`: How often to check for new work (default: 30000)
- `workspace_root`: Where to create issue workspaces (default: ./workspace)
- `hooks_*`: Execute scripts at various lifecycle points
- `agent_max_turns`: Maximum turns per agent session

## Usage

```bash
symphony --workflow WORKFLOW.md
```

### Command Line Options

- `--workflow`, `-w`: Path to WORKFLOW.md (default: ./WORKFLOW.md)
- `--poll-interval`: Override polling interval in milliseconds
- `--max-concurrent`: Override max concurrent agents
- `--workspace-root`: Override workspace root directory
- `--log-level`: Set logging level (DEBUG, INFO, WARNING, ERROR)
- `--port`: Enable HTTP server on specified port

## How It Works

1. **Poll**: Symphony polls your GitHub Project for issues in active states
2. **Claim**: Issues are claimed and assigned isolated workspaces
3. **Run**: Coding agents execute the work autonomously
4. **Complete**: Agents submit proof of work (PRs, CI status)
5. **Manage**: Team leads review and accept completed work

## License

Apache License 2.0
