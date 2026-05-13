# ARCHITECTURE

> Top-level map of the repository. **Read this before navigating the code.**
> Inspired by [matklad's ARCHITECTURE.md pattern](https://matklad.github.io/2021/02/06/ARCHITECTURE.md.html)
> and OpenAI's [harness engineering](https://openai.com/index/harness-engineering/) approach.

This document is the agent's map of the codebase. It exists so a Codex/OpenCode
agent can orient itself in **<200 lines** and know **where to look next** —
not to teach the full system at once.

---

## Bird's-eye view

This repository hosts **two cooperating subsystems** plus a knowledge base:

```
┌─────────────────────────────────────────────────────────────────┐
│                  symphony-opencode-gh-issues-setup              │
│                                                                 │
│   ┌─────────────────┐         ┌─────────────────────────────┐  │
│   │   symphony/     │         │       nextjs-app/           │  │
│   │  (Python)       │         │  (TypeScript / Next.js 16)  │  │
│   │                 │         │                             │  │
│   │ Orchestrator    │ spawns  │ Course-book + slide deck    │  │
│   │ for autonomous  │ ──────► │ web app (the "product"      │  │
│   │ coding agents   │ agents  │ the agents build)           │  │
│   └─────────────────┘         └─────────────────────────────┘  │
│           │                                                     │
│           ▼                                                     │
│   GitHub Issues / Projects  ◄── humans steer here              │
│                                                                 │
│   ┌─────────────────────────────────────────────────────────┐  │
│   │  docs/  — system of record (design, plans, refs)        │  │
│   └─────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
```

**Humans steer. Agents execute.** Engineers manage work at the issue/PR level
and maintain the harness (this document, `AGENTS.md`, `docs/`, lints, hooks).
Agents read the harness and write the code.

---

## Top-level layout

```
.
├── AGENTS.md                # Map for agents — table of contents, ~200 lines
├── ARCHITECTURE.md          # ← you are here
├── README.md                # Human-facing project description
├── WORKFLOW.md.example      # Symphony config template
├── pyproject.toml           # symphony/ package metadata (DO NOT modify Python)
│
├── .github/workflows/       # CI + Symphony GitHub Actions runners
│   ├── symphony-poll.yml    # scheduled poll of GitHub Project for new work
│   ├── symphony-issue.yml   # spawns an agent for a single issue
│   ├── opencode.yml         # OpenCode agent runtime
│   ├── auto-review.yml      # agent-to-agent PR review
│   └── issue-generator.yml  # agent that creates issues from prompts
│
├── .opencode/               # OpenCode agent configuration (skills, prompts)
│
├── symphony/                # ⚠️ Python orchestrator — DO NOT edit (per AGENTS.md)
│   ├── orchestrator.py      # poll loop, dispatch, stall detection, retries
│   ├── agent_runner.py      # spawn + monitor a single coding agent
│   ├── workspace.py         # per-issue isolated workspace dirs
│   ├── workflow_loader.py   # parse WORKFLOW.md YAML front-matter
│   ├── config.py            # typed config + env-var resolution
│   └── tracker/             # GitHub Issues/Projects API client
│
├── nextjs-app/              # The product the agents build (Next.js 16)
│   ├── AGENTS.md            # ⚠️ scope-local rules — Next.js 16 has breaking changes
│   ├── src/
│   │   ├── app/             # App Router routes (concepts/, sessions/, presentation/, api/)
│   │   ├── components/      # marp-deck, reveal-deck, ui/*
│   │   ├── content/slides/  # Markdown source for slide content
│   │   ├── lib/             # course.ts, marp.ts, utils.ts
│   │   └── test/            # vitest setup
│   └── package.json
│
├── slides/                  # Static reveal.js deck (build artifacts)
├── course-book/             # Reference material on harness engineering / Symphony
│
└── docs/                    # System of record — see docs/index.md
    ├── design-docs/         # versioned design decisions + core beliefs
    ├── exec-plans/          # active/, completed/, tech-debt-tracker.md
    ├── product-specs/       # user-facing feature specs
    ├── references/          # llms.txt-style external docs pulled in-repo
    └── generated/           # auto-generated reference (db schema, etc.)
```

---

## Layered architecture (per business domain)

Inside `nextjs-app/src/`, every business domain (e.g. `slides`, `sessions`,
`concepts`, `presentation`) is built around a **rigid layer model**.
Dependencies flow forward only:

```
   ┌────────┐   ┌────────┐   ┌────────┐
   │ Types  │ → │ Config │ → │  Repo  │ ──┐
   └────────┘   └────────┘   └────────┘   │
                                          ▼
   ┌──────────┐   ┌─────────┐   ┌─────────┐   ┌─────────┐
   │Providers │ → │ Service │ → │ Runtime │ → │   UI    │
   └──────────┘   └─────────┘   └─────────┘   └─────────┘
                                                   │
                                                   ▼
                                           App Wiring + UI
```

| Layer       | Responsibility                                 | May depend on                  |
| ----------- | ---------------------------------------------- | ------------------------------ |
| `Types`     | Pure type defs, Zod schemas, branded types     | nothing                        |
| `Config`    | Env-resolved configuration, feature flags      | Types                          |
| `Repo`      | Persistence (FS, DB, blob)                     | Types, Config                  |
| `Providers` | Cross-cutting (auth, telemetry, connectors)    | Types, Config, Utils           |
| `Service`   | Business logic, pure where possible            | Types, Config, Repo, Providers |
| `Runtime`   | Orchestration, scheduling, side-effecting glue | everything below               |
| `UI`        | React components, route handlers               | everything below               |

**Cross-cutting concerns** (auth, telemetry, feature flags) only enter through
`Providers`. Anything else is disallowed and should be flagged in code review.

> See [`docs/design-docs/core-beliefs.md`](docs/design-docs/core-beliefs.md)
> for the rationale and what to do when you feel like crossing a boundary.

---

## Symphony orchestrator (Python — reference only, not operational)

> **Note:** The Python orchestrator (`symphony/`) is **reference material only**.
> It is not running in production. It exists so agents and humans can understand
> the intended dispatch model. Do not run, modify, or depend on it for any
> operational task. All real work happens through GitHub Actions and the Next.js app.

The Python side is treated as a **stable platform** for this repo. Per the
top-level `AGENTS.md`: **do not modify Python code**. If you need a behaviour
change in the orchestrator, file an issue and let a human + a Python-cleared
agent handle it.

Key modules and their single responsibility:

| Module                   | Responsibility                                       |
| ------------------------ | ---------------------------------------------------- |
| `orchestrator.py`        | Poll loop, dispatch, stall detection, retry         |
| `agent_runner.py`        | Spawn + monitor one agent process                    |
| `workspace.py`           | Create/clean per-issue workspace dirs                |
| `workflow_loader.py`     | Parse `WORKFLOW.md` YAML + prompt template           |
| `config.py`              | Typed config, env resolution, validation             |
| `tracker/github.py`      | GraphQL client for GitHub Issues + Projects v2       |

Lifecycle: `poll → claim → workspace → spawn agent → PR → review → merge`.
See [`docs/design-docs/symphony-lifecycle.md`](docs/design-docs/symphony-lifecycle.md).

---

## Where to look next

| You want to…                                | Read                                                  |
| ------------------------------------------- | ----------------------------------------------------- |
| Understand how to behave as an agent here   | [`AGENTS.md`](AGENTS.md)                              |
| Learn the operating principles              | [`docs/design-docs/core-beliefs.md`](docs/design-docs/core-beliefs.md) |
| Find an active execution plan               | [`docs/exec-plans/active/`](docs/exec-plans/active/)  |
| Check architectural quality                 | [`docs/QUALITY_SCORE.md`](docs/QUALITY_SCORE.md)      |
| See what's planned product-side             | [`docs/product-specs/index.md`](docs/product-specs/index.md) |
| Look up an external library's docs          | [`docs/references/`](docs/references/)                |
| Check known tech debt                       | [`docs/exec-plans/tech-debt-tracker.md`](docs/exec-plans/tech-debt-tracker.md) |
| Read the Next.js 16 caveats                 | [`nextjs-app/AGENTS.md`](nextjs-app/AGENTS.md)        |

---

## Invariants (enforced — do not break)

1. **No manually-written Python.** Symphony's Python is owned by humans only.
2. **No layer skipping.** Domains follow Types → Config → Repo → Providers → Service → Runtime → UI.
3. **Parse, don't validate.** Data crossing a boundary must be parsed via Zod or a typed SDK.
4. **File size ceiling: 200–300 lines.** Split before exceeding.
5. **Feature-first folders.** New features live in their own folder under `src/features/` or `src/app/<route>/`.
6. **Every code change is a PR.** No direct commits to `main`. Co-author `TaQuangKhoi`.
7. **Knowledge lives in the repo.** If it's not in `docs/` or code, it doesn't exist (to the agent).

These are mechanical rules, not preferences. If you find yourself wanting to
break one, write a design doc in `docs/design-docs/` first.
