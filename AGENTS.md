# Agent Guidelines

> **⚠️ Lưu ý quan trọng:** Không phát triển hoặc chỉnh sửa code Python trong repository này. Tất cả các thay đổi liên quan đến Python đều không được thực hiện.



## Kiến trúc & Nguyên tắc Code

> **🏗️ Áp dụng Clean Architecture, SOLID và Feature Layer để giữ file code ngắn gọn, tách biệt, giảm git diff conflict.**

### Clean Architecture

- Chia code theo các lớp rõ ràng: **Domain → Application → Infrastructure → Presentation**.
- Mỗi lớp chỉ phụ thuộc vào lớp bên trong (dependency rule).
- Không để business logic lẫn vào UI hoặc infrastructure.

### SOLID Principles

- **S** — Single Responsibility: Mỗi file/class/function chỉ làm **một việc duy nhất**.
- **O** — Open/Closed: Mở rộng qua abstraction, không sửa trực tiếp code cũ.
- **L** — Liskov Substitution: Subtype phải thay thế được supertype mà không phá vỡ hành vi.
- **I** — Interface Segregation: Tách interface nhỏ thay vì một interface lớn.
- **D** — Dependency Inversion: Phụ thuộc vào abstraction, không phụ thuộc vào implementation cụ thể.

### Feature Layer (Feature-First Structure)

- Tổ chức code theo **feature** (tính năng) thay vì theo loại file (`components/`, `hooks/`, ...).
- Mỗi feature là một thư mục độc lập, chứa đủ các lớp cần thiết của nó.
- Ví dụ cấu trúc:
  ```
  src/
    features/
      auth/
        components/
        hooks/
        services/
        types.ts
        index.ts
      dashboard/
        ...
  ```
- Ưu điểm: **file nhỏ hơn**, dễ đọc, dễ review, **giảm git diff conflict** khi nhiều agent/dev làm việc song song.

### Quy tắc thực hành

- Mỗi file **không quá 200–300 dòng**; nếu dài hơn, hãy tách thành file nhỏ hơn.
- Ưu tiên tách logic thành custom hooks, services, hoặc utilities riêng biệt.
- Không viết nhiều concern khác nhau trong cùng một file.
- Khi thêm tính năng mới, tạo feature folder mới thay vì thêm vào file hiện có.

---

## Commit Author

- Always add TaQuangKhoi as a co-author on all commits

## Creating Pull Requests

After editing any code in this repository, you **must** create a Pull Request (PR) instead of directly committing to the main branch. **Always create a PR after any code change.**

### PR Requirements

- All code changes must be submitted via Pull Request
- PRs require at least one review before merging
- Describe the changes made and the reasoning behind them
- Ensure all tests pass before requesting review

### When to Create a PR

- After fixing a bug
- After adding new functionality
- After refactoring code
- After updating documentation
- After any code modification whatsoever

### How to Create a PR

1. Make your changes in a feature branch
2. Commit your changes with clear commit messages
3. Push the branch to your fork
4. Open a Pull Request against the main branch
5. Wait for review and address any feedback

---

## Symphony Orchestration System

This repository is managed by **Symphony** — an autonomous coding-agent orchestration system that monitors GitHub Issues and spawns isolated agents to implement them. Understanding this system is essential for all agents operating in this environment.

### What Symphony Does

Symphony treats the GitHub Project board as a state machine:

1. **Poll** — Symphony polls the GitHub Project for issues in active states (`Todo`, `In Progress`).
2. **Claim** — Eligible issues are claimed and given an isolated workspace directory.
3. **Run** — A coding agent (you) is spawned to implement the issue autonomously.
4. **Complete** — The agent submits proof of work (PR, CI status) and the issue is reviewed.
5. **Retry** — If an agent crashes or stalls, Symphony reschedules it automatically with exponential backoff.

Engineers manage work at the issue/PR level; they do **not** supervise individual agent sessions.

### WORKFLOW.md — Repository Contract

The `WORKFLOW.md` file in the project root is the repository-owned configuration contract for Symphony. It is a YAML front-matter file followed by the agent prompt template. See `WORKFLOW.md.example` for a full reference.

Key sections:

```yaml
tracker:
  kind: github
  endpoint: https://api.github.com/graphql  # GitHub Enterprise Server users must set a custom endpoint
  api_key: $GITHUB_TOKEN          # resolved from env; never commit the raw token value
                                  # token requires scopes: repo, read:project, write:project
  project_slug: "owner/project-number"
  active_states: [Todo, In Progress]
  terminal_states: [Done, Closed]

polling:
  interval_ms: 30000              # how often Symphony checks for work

workspace:
  root: ~/symphony_workspaces     # root dir; each issue gets a sub-dir

hooks:                            # shell scripts run at lifecycle events
  after_create: ...
  before_run: ...
  after_run: ...
  before_remove: ...
  timeout_ms: 60000

agent:
  max_concurrent_agents: 5        # parallel agent cap
  max_turns: 20
  max_retry_backoff_ms: 300000    # 5 min max backoff

codex:
  command: codex app-server
  approval_policy: AskForApproval
  turn_timeout_ms: 3600000        # max wall-clock time (ms) for a single agent turn (3 600 000 ms = 1 h)
  stall_timeout_ms: 300000        # 5 min stall threshold
```

### Agent Behavior Inside Symphony

When Symphony spawns you, you are running inside an **isolated workspace** assigned to a single GitHub Issue. Follow these rules:

#### Context Gathering — Read GitHub Issues First
Before writing any code, **always read GitHub Issues to build project context**:

1. **Read your assigned issue** — understand the full requirements, acceptance criteria, and any linked issues.
2. **Read related issues** — check issues referenced in comments, linked via "Depends on" / "Blocks", or sharing the same labels/milestone.
3. **Skim recent closed issues** — understand what has already been shipped and decisions that were made.
4. **Check open issues in the same milestone** — understand the broader scope of work being done in parallel.

Use `gh issue view <number>` and `gh issue list` to fetch issue content. This step is **mandatory** — skipping it risks duplicating work, missing dependencies, or implementing something that conflicts with parallel agents.

#### Workspace Isolation
- **Work only within your assigned workspace directory.** Do not read or write files outside it.
- Treat the workspace as a fresh clone of the repository scoped to your issue.
- Assume other agents may be running concurrently on other issues.

#### Issue Lifecycle & States
| State | Meaning |
|---|---|
| `Todo` | Queued; eligible for dispatch if no non-terminal blockers exist |
| `In Progress` | Actively being worked on by an agent |
| `Done` / `Closed` | Terminal — Symphony will clean up the workspace |
| `Cancelled` / `Duplicate` | Terminal — agent will be stopped |

Do not manually change issue states; Symphony and the engineering team manage transitions.

#### Retry & Continuation Runs
- Symphony may re-spawn you if the previous attempt stalled, timed out, or failed.
- If `attempt > 1`, check workspace history and PR comments to understand what was already done before continuing.
- Do not redo work that is already committed or submitted.

#### Proof of Work
When you complete an issue, provide clear proof of work:
- Open a Pull Request linked to the issue
- Ensure CI checks pass
- Write a clear PR description summarising changes, rationale, and test coverage
- Do not close the issue yourself; Symphony and the review team handle acceptance

#### Hooks
Symphony runs shell hooks at lifecycle points (`after_create`, `before_run`, `after_run`, `before_remove`). These may set up dependencies, run migrations, or clean up. If a hook script exists in the workspace, assume it has already been executed before your session starts.

### Running Symphony

```bash
symphony --workflow WORKFLOW.md
```

Optional overrides:

| Flag | Purpose |
|---|---|
| `--poll-interval MS` | Override polling interval |
| `--max-concurrent N` | Override concurrent agent cap |
| `--workspace-root PATH` | Override workspace root |
| `--log-level LEVEL` | Set log verbosity (DEBUG/INFO/WARNING/ERROR) |
| `--port PORT` | Enable HTTP status server |

### Architecture Overview

```
GitHub Project Board
        │  (poll active states)
        ▼
   Orchestrator  ◄──── WORKFLOW.md (config + prompt template)
        │
        ├── WorkspaceManager  →  ~/symphony_workspaces/<issue-id>/
        │
        └── AgentRunner  →  Spawns: you (coding agent)
                                    ↓
                             PR + CI (proof of work)
                                    ↓
                             Engineering team review
```

Symphony's source lives in the `symphony/` directory of this repository. Key modules:

| Module | Responsibility |
|---|---|
| `orchestrator.py` | Poll loop, dispatch, stall detection, retry scheduling |
| `agent_runner.py` | Spawn and monitor individual coding agents |
| `workspace.py` | Create and clean up per-issue workspace directories |
| `workflow_loader.py` | Parse `WORKFLOW.md` YAML front-matter + prompt template |
| `config.py` | Typed config with env-var resolution and validation |
| `tracker/` | GitHub Issues/Projects API integration |
