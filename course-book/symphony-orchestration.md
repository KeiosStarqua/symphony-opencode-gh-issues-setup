# Symphony: Open-Source Spec for Codex Orchestration

**Source:** https://openai.com/index/open-source-codex-orchestration-symphony/

**Date:** April 2026

## Overview

Symphony turns project work into isolated, autonomous implementation runs, allowing teams to manage work instead of supervising coding agents.

The exciting part is that the barrier to experimenting with these coding agent systems is now surprisingly low. You can just build things with Codex. We were thrilled to see the engineering community using Symphony in the weeks since release, garnering over 15K GitHub stars as of April 23.

## Core Idea

When you open the Symphony repository, the first thing you'll notice is that Symphony is technically just a **SPEC.md file** — a definition of the problem and the intended solution. Rather than building a complex supervision system, we defined the problem and intended solutions, giving agents high-level steering.

## How Symphony Works

Symphony treats Linear as a state machine, gives each ticket its own Codex agent, and respawns agents that crash mid-task.

In a demo video, Symphony monitors a Linear board for work and spawns agents to handle the tasks. The agents complete the tasks and provide proof of work: CI status, PR review feedback, complexity analysis, and walkthrough videos. When accepted, the agents land the PR safely.

**Engineers do not need to supervise Codex; they can manage the work at a higher level.**

## Key Components

### 1. WORKFLOW.md
Repository-owned workflow contract that defines:
- Tracker configuration (Linear)
- Polling settings
- Workspace management
- Agent settings
- Hooks for lifecycle events

### 2. Issue Tracker Integration
- Polls Linear for work items
- Creates isolated workspace per issue
- Monitors ticket states as state machine

### 3. Agent Orchestration
- Spawns isolated coding agents per issue
- Respawns crashed agents
- Handles retries with exponential backoff

### 4. Proof of Work
Agents provide:
- CI status
- PR review feedback
- Complexity analysis
- Walkthrough videos

## Architecture

```
Issue Tracker (Linear) → Orchestrator → Workspace Manager → Codex Agent
                              ↓
                         WORKFLOW.md (repo-owned config)
```

## Prerequisite: Harness Engineering

Symphony works best in codebases that have already adopted harness engineering practices, including:
- Agent-friendly repository structures
- Automated tests
- Guardrails that allow Codex to operate with limited supervision

## OpenAI's Internal Results

- Teams reported a **sixfold jump in merged pull requests** during Symphony's first three weeks
- One engineer made three significant code changes from the Linear mobile app while staying in a cabin with weak Wi-Fi
- With engineers no longer supervising individual Codex sessions, the perceived cost of each code change drops

## Community Adoption

- Over 22K GitHub stars
- Community ports to Claude Code with GitHub Issues
- Linear founder reported a spike in new workspaces after Symphony's release

## Resources

- [Symphony GitHub Repository](https://github.com/openai/symphony)
- [Symphony SPEC.md](https://github.com/openai/symphony/blob/main/SPEC.md)
- [Elixir Reference Implementation](https://github.com/openai/symphony/blob/main/elixir/README.md)