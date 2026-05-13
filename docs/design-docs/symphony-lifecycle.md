# Symphony lifecycle

> **Status:** active. Last verified 2026-05-13.

How a GitHub Issue becomes a merged Pull Request in this repo, end to end.
This is the contract between the Python orchestrator and the agents it spawns.

---

## State machine

Symphony treats the GitHub Project board as a state machine. Issues move
through these states; nothing else moves them.

```
   ┌──────┐  poll   ┌──────────────┐  spawn   ┌─────────┐  PR opened   ┌────────┐
   │ Todo │ ──────► │ In Progress  │ ───────► │  Agent  │ ───────────► │ Review │
   └──────┘         └──────────────┘          └─────────┘              └───┬────┘
                          ▲                        │                       │
                          │ retry (backoff)        │ stall / crash         │ merge
                          └────────────────────────┘                       ▼
                                                                       ┌──────┐
                                                                       │ Done │
                                                                       └──────┘
```

| State              | Meaning                                                            |
| ------------------ | ------------------------------------------------------------------ |
| `Todo`             | Queued. Eligible for dispatch when no non-terminal blockers exist. |
| `In Progress`      | An agent is actively working on it.                                |
| `Done` / `Closed`  | Terminal. Symphony cleans up the workspace.                        |
| `Cancelled` / `Duplicate` | Terminal. Agent is stopped if running.                      |

**Humans do not flip states by hand.** Symphony and the engineering review
team transition states; agents only signal completion via PR + CI.

---

## Lifecycle stages

### 1. Poll

`symphony/orchestrator.py` polls the GitHub Project on a fixed interval
(default 30s, configurable in `WORKFLOW.md`). The poll is a single GraphQL
query that returns issues in `active_states`.

Output: a list of candidate issues with id, title, body, labels, links.

### 2. Claim

For each candidate, the orchestrator checks:

- Is there a free slot under `agent.max_concurrent_agents`?
- Are all "Depends on" issues in a terminal state?
- Has the issue exceeded its retry budget?

If yes/yes/no, Symphony **claims** the issue by transitioning it to
`In Progress` and writes a claim record to its in-memory dispatch table.

### 3. Workspace creation

`symphony/workspace.py` creates an isolated directory under
`workspace.root` (default `~/symphony_workspaces/<issue-id>/`). It is a
fresh clone of the repo scoped to the issue. **The agent only sees this
directory.**

`after_create` hooks run here (dependency install, env bootstrap).

### 4. Agent spawn

`symphony/agent_runner.py` launches the configured coding agent (Codex CLI
or OpenCode) with:

- the rendered prompt template from `WORKFLOW.md`
- the issue body, comments, and linked-issue context as a single payload
- environment variables resolved from `config.py`
- a turn timeout (`turn_timeout_ms`) and stall timeout (`stall_timeout_ms`)

`before_run` hooks fire just before the agent starts.

### 5. Agent execution

The agent operates **autonomously** inside its workspace:

1. Read the assigned issue (`gh issue view <number>`).
2. Read related/linked issues and recent closed ones for context.
3. Plan, edit, test, commit on a feature branch.
4. Push and open a PR linked to the issue.
5. Wait for CI; address review comments from the auto-review agent.

The agent **does not close the issue**; that is reserved for the human
review team or Symphony itself when terminal state is detected.

### 6. Stall detection + retry

The orchestrator monitors the agent process for:

- **Wall-clock timeout** — `turn_timeout_ms` exceeded.
- **Stall** — no stdout/stderr/file activity for `stall_timeout_ms`.
- **Crash** — non-zero exit before PR open.

On any of these, Symphony schedules a **retry with exponential backoff**
(capped at `max_retry_backoff_ms`). On retry, the agent is told its
`attempt > 1` and instructed to inspect prior PR comments before continuing.

`after_run` hooks fire on every termination, success or failure.

### 7. Review

When the PR is opened, `.github/workflows/auto-review.yml` triggers a
second agent that does an independent diff review. It posts inline
comments and a final pass/fail verdict. Humans only intervene when
judgment is required (taste calls, security boundaries, ambiguous specs).

### 8. Merge + cleanup

On merge, the PR closes the linked issue (via `Fixes #N`), Symphony
detects the terminal state on its next poll, runs `before_remove` hooks,
and deletes the workspace.

---

## Retry semantics

| Signal              | Action                                                       |
| ------------------- | ------------------------------------------------------------ |
| Agent exits 0, no PR | Treat as stall; retry.                                      |
| Agent exits non-0   | Retry with backoff.                                          |
| Stall timeout       | Kill process, retry with backoff.                            |
| Turn timeout        | Kill process, retry with backoff.                            |
| Issue moved to terminal mid-run | Stop agent, do not retry.                        |
| `attempt` exceeds policy budget | Mark issue blocked; require human triage.        |

Retries are **stateful**: the same workspace directory can be reused, and
Git history from the prior attempt is visible. Agents are expected to
inspect it before redoing work.

---

## What an agent can rely on

- The workspace is a clean clone with `origin` pointing at this repo.
- `gh` CLI is authenticated as the Symphony bot user.
- Hooks listed in `WORKFLOW.md` have already run (`after_create`, `before_run`).
- Other agents may be running concurrently on **other workspaces** — never
  on the same one.
- The issue body and the rendered prompt are the entire spec; if context
  is missing, the right move is to read linked issues, not to ask.

## What an agent must produce

- A feature branch pushed to `origin`.
- A Pull Request with a clear "why" in the description.
- Green CI (or a written justification for any expected red).
- `Co-Authored-By: TaQuangKhoi <…>` trailers on every commit.

---

## See also

- [`../../ARCHITECTURE.md`](../../ARCHITECTURE.md) — top-level map
- [`core-beliefs.md`](core-beliefs.md) — operating principles
- [`../RELIABILITY.md`](../RELIABILITY.md) — SLOs + retry budgets
- `WORKFLOW.md.example` — full config reference
