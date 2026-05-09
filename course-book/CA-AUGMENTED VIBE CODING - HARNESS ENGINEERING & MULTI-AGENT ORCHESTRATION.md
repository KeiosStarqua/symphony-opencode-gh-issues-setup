# CA-AUGMENTED VIBE CODING: HARNESS ENGINEERING & MULTI-AGENT ORCHESTRATION

**Target Audience:** Developers with basic AI prompting experience who want to build reliable multi-agent systems
**Format:** 9 Sessions | 120 minutes/session | 3 weeks
**Language:** English
**Core Stack:** OpenCode CLI + Web, Claude Code, Clean Architecture, TypeScript, Biome, Vitest, GitHub Actions, GitHub Issues/Projects, shadcn/ui

> **Course Philosophy:** The modern engineer no longer writes code — the engineer designs environments, feedback loops, and control systems that allow agents to do reliable work. *"Humans steer. Agents execute."* — OpenAI Harness Engineering

---

## 📅 WEEK 1: FOUNDATIONS

### Session 1 (Mon): Clean Architecture for Multi-Agent Environments

**⏱️ Duration:** 120 mins
**🎯 Objectives:** Experience why unstructured code breaks agent collaboration; explore a repo structure that lets agents work in parallel without stepping on each other

---

#### 🔍 EMPATHIZE (00:00–00:15) — Feel the problem first

Open a small, messy AI-generated codebase on screen — something like an Express app where everything lives in `index.ts`. No explanation needed yet.

A good opening question to the room:
> *"I'm going to ask an AI agent to add a 'forgot password' feature here. Where do you think it'll put the code?"*

Hear a few responses, then run the prompt live with OpenCode. Let the result speak for itself.

After the demo, a natural follow-up:
> *"Now we've seen what happened — what do you think caused it?"*

---

#### 🎯 DEFINE (00:15–00:25) — Name the problem together

A simple prompt works well here:
> *"The agent failed because ___"*

This usually surfaces responses like "it didn't know where things belong" or "everything was in one place". No need to correct or redirect — students are already naming the real problem.

Once a few ideas are on the table, a reframe worth offering:
> *"What you're describing — agents needing clear, machine-readable boundaries — is exactly the problem Clean Architecture was built to solve."*

Introduce the vocabulary here, after they've already articulated the need for it.

---

#### 💡 IDEATE (00:25–00:45) — Let students design it first

A good prompt for small groups (2–3 people):
> *"If three AI agents were working on this app at the same time, what folder structure or rules would you put in place so they don't break each other's work?"*

Give them 15 minutes. Paper sketches, shared docs, whiteboard — whatever feels natural to them.

When groups share back, map what they propose onto the 6-layer model:

```
Types → Config → Repo → Service → Runtime → UI
```

A useful thing to reflect back to the room:
> *"Most of what you designed is already in Clean Architecture. You reasoned your way to it from the problem — that's the right direction."*

---

#### 🛠️ PROTOTYPE (00:45–01:50) — Build something real

Students work with OpenCode to build a CA-structured project. A natural sequence that tends to work:

1. Scaffold the 6 folders: `types/`, `config/`, `repo/`, `service/`, `runtime/`, `ui/`
2. Set up TypeScript strict mode and Biome boundary rules
3. Migrate the messy `index.ts` from the demo into the right layers
4. Write one test that confirms no `ui/` file imports directly from `repo/`

Around the 01:30 mark, it's worth pausing to show what happens when a boundary is crossed — a bad import triggers Biome in real time. Students who haven't seen a linter block an architectural violation tend to find this moment memorable.

---

#### 🔁 REFLECT (01:50–02:00) — Close with the original question

A good closing prompt to bring it full circle:
> *"If we ran the same agent prompt from the beginning — 'add a forgot password feature' — on your new structure, what would happen differently?"*

A side-by-side view of the original messy codebase and the new CA structure often lands the point better than any summary.

Open Q&A. Common territory: CA violations that AI tends to generate, and how the linter catches them.

---

**📦 Deliverable:** A CA-compliant project skeleton with Biome boundary rules and one structural test. Students may also want to keep their Ideate sketch — it tends to be a useful personal reference later.

**🔑 Key Concepts:** Dependency Rule, Module Isolation, 6-Layer Stack (Types → Config → Repo → Service → Runtime → UI), Agent-Friendly Boundaries

**🎨 Design Thinking Arc:** Empathize → Define → Ideate → Prototype → Reflect

**💬 Guiding Question:** *"How might we design a codebase so that multiple AI agents can work in parallel without breaking each other's work?"*

---

### Session 2 (Wed): Harness Engineering — Designing the Environment for Agents

**⏱️ Duration:** 120 mins
**🎯 Objectives:** Shift mental model from "code writer" to "environment designer"; build an agent-legible repo

#### Agenda

- **00:00-00:20** | Theory: **Agent = Model + Harness**. Lessons from OpenAI: 0 manually-written code, 1 million lines in 5 months with 3 engineers. When an agent fails → ask "what capability is missing?", not "try harder". **"What agents can't see doesn't exist"** — knowledge in Slack is invisible; encode everything into the repo
- **00:20-00:50** | Demo: `AGENTS.md` as a **table of contents** (~100 lines), NOT an encyclopedia. Why monolithic AGENTS.md fails. `docs/` structure: `design-docs/`, `exec-plans/active/`, `exec-plans/completed/`, `references/llms.txt`. Progressive disclosure pattern
- **00:50-01:50** | Lab: Build the full `docs/` structure. Write a lean AGENTS.md with pointers. Test: can a new agent onboard from AGENTS.md alone in under 5 minutes?
- **01:50-02:00** | Wrap-up: Checklist — is everything in Slack/Notion now encoded in the repo? Q&A

**📦 Deliverable:** AGENTS.md (~100 lines) + docs/ structure with indexed knowledge base
**🔑 Key Concepts:** Agent Legibility, Progressive Disclosure, Repository as System of Record, Harness Engineering

---

### Session 3 (Fri): OpenCode CLI & Web — Maximizing Speed

**⏱️ Duration:** 120 mins
**🎯 Objectives:** Master OpenCode CLI and web UI for fast, context-aware agent sessions

#### Agenda

- **00:00-00:20** | Theory: OpenCode ecosystem — CLI vs Web UI, when to use each. App-server protocol (JSON-RPC over stdio) — the same protocol Symphony uses to spawn agents. Multi-session parallel management
- **00:20-00:50** | Demo: opencode CLI setup. `@mention` strategy for context injection. Session persistence and multi-turn memory. Web UI: real-time session monitoring, parallel session management. Live comparison: output quality with vs without the harness
- **00:50-01:50** | Lab: Use OpenCode to scaffold the CA project from Session 1. Inject AGENTS.md + docs/ as context. Run a parallel session. Test enforcement with intentionally bad prompts — watch the harness catch violations
- **01:50-02:00** | Wrap-up: Anti-patterns when using OpenCode. Q&A

**📦 Deliverable:** CA project scaffolded by OpenCode with harness active; parallel session logs documented
**🔑 Key Concepts:** OpenCode CLI, Context Injection, App-Server Protocol, Parallel Sessions

---

## 📅 WEEK 2: HARNESS ENGINEERING DEEP DIVE

### Session 4 (Mon): Taste Invariants — Quality Gates Agents Cannot Bypass

**⏱️ Duration:** 120 mins
**🎯 Objectives:** Build deterministic quality gates that encode team standards — and teach agents to self-correct

#### Agenda

- **00:00-00:20** | Theory: **Taste Invariants** — a small set of opinionated rules encoding team standards. Real OpenAI examples: parse-don't-validate at boundaries, structured logging, naming conventions, file size limits. Linter error messages as **"positive prompt injection"** — remediation instructions baked into error text so agents self-correct without human intervention
- **00:20-00:50** | Demo: Custom Biome rules for CA boundaries. tsconfig strict mode. Vitest coverage thresholds. CI pipeline with GitHub Actions — linter failure = PR blocked. Example of an agent self-correcting from a linter hint
- **00:50-01:50** | Lab: Implement 5 taste invariants: (1) no cross-layer imports, (2) parse-don't-validate at boundaries, (3) no `any` type, (4) structured logging only, (5) naming conventions. Each linter error includes an agent-readable remediation hint
- **01:50-02:00** | Wrap-up: "Enforce invariants, not implementations." Q&A

**📦 Deliverable:** Custom Biome rules + Vitest structural tests + CI pipeline with taste invariant enforcement
**🔑 Key Concepts:** Taste Invariants, Positive Prompt Injection, Custom Linters, Parse-Don't-Validate

---

### Session 5 (Wed): Application Legibility — Observability as Agent Context

**⏱️ Duration:** 120 mins
**🎯 Objectives:** Give agents "eyes" into the running app so they can self-validate and self-fix

#### Agenda

- **00:00-00:20** | Theory: The real bottleneck is not code throughput — it is **human QA capacity**. Solution: make the app legible to agents. Agents need runtime context: structured logs, metrics, screenshot diffs. This is what enables "agent runs for 6 hours while humans are sleeping"
- **00:20-00:50** | Demo: App bootable per git worktree (isolated dev instance per task). Structured logging with OpenTelemetry. MCP tools that expose app state to OpenCode. Example powerful prompt: *"ensure service startup completes in under 800ms"* — agent reads logs, diagnoses, fixes, verifies
- **00:50-01:50** | Lab: Set up git worktree isolation. Add structured logging. Write one MCP skill exposing logs to OpenCode. Test: agent self-diagnoses and fixes a seeded performance issue
- **01:50-02:00** | Wrap-up: When is human QA still needed? Q&A

**📦 Deliverable:** App with per-worktree isolation, structured observability, and MCP tool for agent self-validation
**🔑 Key Concepts:** Application Legibility, Git Worktree Isolation, MCP Skills, Observability as Agent Context

---

### Session 6 (Fri): Garbage Collection & Drift Prevention

**⏱️ Duration:** 120 mins
**🎯 Objectives:** Implement automated systems to fight AI slop and prevent architectural drift from compounding

#### Agenda

- **00:00-00:20** | Theory: **Agents replicate existing patterns — including bad ones**. OpenAI spent every Friday (20% of the week) cleaning up "AI slop" — that didn't scale. Solution: **Golden Principles** + automated garbage collection. Treat technical debt like a high-interest loan: pay it down continuously, not in painful bursts
- **00:20-00:50** | Demo: Golden Principles examples: prefer shared utilities over hand-rolled helpers; validate at boundaries, never probe data YOLO-style. `doc-gardening` agent: daily scheduled scan → opens targeted fix-up PRs automatically. Quality grades tracked per domain/layer
- **00:50-01:50** | Lab: Write a GitHub Actions cron job: dead code scan, duplicate detection, complexity analysis, doc freshness check. Agent creates targeted refactoring PRs. Configure auto-merge for trivial cleanup PRs
- **01:50-02:00** | Wrap-up: "Corrections are cheap. Waiting is expensive." Merge philosophy at high throughput. Q&A

**📦 Deliverable:** Automated garbage collection — scheduled scans + auto-remediation PRs + quality grade tracking
**🔑 Key Concepts:** Golden Principles, Doc-Gardening Agent, Quality Grades, Automated Drift Detection

---

## 📅 WEEK 3: SYMPHONY, UI & CAPSTONE

### Session 7 (Mon): Symphony — Multi-Agent Orchestration at Scale

**⏱️ Duration:** 120 mins
**🎯 Objectives:** Implement Symphony-style orchestration: issue tracker as control plane, objectives-based agents, self-healing pipelines

#### Agenda

- **00:00-00:20** | Theory: Context switching is the real bottleneck (3-5 sessions = human limit). Symphony inverts the model: agents pull from the issue tracker instead of being supervised. Result: **+500% landed PRs** in 3 weeks. Key insight: **"Treating agents as rigid state machine nodes doesn't work"** — assign objectives, not transitions. "Give them tools and context and let them cook"
- **00:20-00:50** | Demo: GitHub Issues as control plane. `WORKFLOW.md` — repo-owned policy file (version-controlled alongside code). Key fields: `active_states`, `terminal_states`, `max_concurrent_agents`, `after_create` hook, `max_concurrent_agents_by_state`. DAG task dependencies. Proof of Work: CI green + video walkthrough + PR review packet. PMs file issues → receive video of feature working
- **00:50-01:50** | Lab: Implement a Symphony-style runner with GitHub Actions. Write `WORKFLOW.md`. Spawn OpenCode agents per issue. Test with 3 parallel issues. Simulate a CI failure → agent self-heals (rebases, retries, resolves conflict). Agent creates a follow-up child issue when it notices out-of-scope improvements
- **01:50-02:00** | Wrap-up: When to use interactive sessions vs Symphony. Symphony handles bulk routine work; interactive handles ambiguous/judgment tasks. Q&A

**📦 Deliverable:** Working Symphony orchestrator — GitHub Issues + WORKFLOW.md + parallel agents + self-healing CI
**🔑 Key Concepts:** Issue Tracker as Control Plane, WORKFLOW.md Contract, Objectives-Based Agents, Proof of Work

---

### Session 8 (Wed): shadcn/ui — Beautiful Web Without the "AI Feeling"

**⏱️ Duration:** 120 mins
**🎯 Objectives:** Build consistent, polished UIs using shadcn/ui theming — and keep the UI layer CA-compliant

#### Agenda

- **00:00-00:20** | Theory: Why AI-generated UIs look like "AI feeling": no design system, inconsistent spacing, every component reinvented. shadcn/ui philosophy: **copy-paste, not install** — you own the code, agents can modify it directly. Design tokens and CSS variables = taste invariants for the UI layer. CA mapping: UI components live in the Interface layer only — never touching Domain or Application
- **00:20-00:50** | Demo: shadcn/ui setup with custom theme. Dark/light mode. CSS variables for spacing and colors. `components.json` config. Showing how an agent can generate a component that stays on-brand because the tokens are enforced
- **00:50-01:50** | Lab: Build an orchestration dashboard for the Symphony project from Session 7. Components: issue list, agent status, live logs, PR review packet viewer. Enforce design tokens. All agent-generated components stay in the Interface layer
- **01:50-02:00** | Wrap-up: Design consistency checklist. When to customize vs use shadcn defaults. Q&A

**📦 Deliverable:** shadcn/ui themed orchestration dashboard — CA-compliant, custom design tokens, agent-generated components
**🔑 Key Concepts:** shadcn/ui Theming, Design Tokens, CSS Variables, Interface Layer in CA

---

### Session 9 (Fri): Capstone — From Issue to Deployed Product

**⏱️ Duration:** 120 mins
**🎯 Objectives:** Apply everything end-to-end: engineer writes 0 lines of code — only steers

#### Agenda

- **00:00-00:15** | Theory: Production readiness checklist. Repo legibility audit: can a new agent onboard in under 5 minutes? All Golden Principles encoded? WORKFLOW.md tested with real issues? shadcn/ui tokens in place?
- **00:15-00:30** | Demo: Full flow walkthrough — Create issue → Symphony picks up → OpenCode executes → CA linters enforce → Proof of Work (CI green + video) → PR review → Auto-merge → Deploy
- **00:30-01:45** | Lab: Each student picks an MVP feature. Execute the full flow. **Goal: engineer writes 0 lines of code.** File the issue, review the proof of work, approve the merge. Measure: how many PRs landed in the session?
- **01:45-02:00** | Showcase: Demo each project. Measure throughput per engineer. Lessons learned. What would you change in the harness?

**📦 Deliverable:** Deployed MVP — CA + Harness + Symphony + shadcn/ui — 0 lines of code written by the engineer
**🔑 Key Concepts:** End-to-End Integration, Production Harness, Proof of Work, Engineer as Environment Designer

---

## 🛠️ INSTRUCTOR NOTES

### Prerequisites
- Node.js v18+, Git, basic TypeScript, basic AI prompting
- GitHub account, OpenCode CLI installed

### Schedule
- **Week 1 (Sessions 1-3):** Foundations — CA, Harness Engineering, OpenCode
- **Week 2 (Sessions 4-6):** Deep Dive — Taste Invariants, Observability, Garbage Collection
- **Week 3 (Sessions 7-9):** Symphony, shadcn/ui, Capstone

### Session Structure (120 min)
- 20 min theory
- 30 min demo
- 60 min lab
- 10 min wrap-up + Q&A

### Teaching Methodology
- 20% theory (principles from OpenAI real-world practice), 60% hands-on, 20% review/debug
- Each session builds on the previous one — cumulative project
- Emphasis: **understand WHY**, not just copy commands

### Key Mental Models to Reinforce Throughout
1. "Humans steer. Agents execute." — engineer = system designer
2. "What agents can't see doesn't exist." — encode everything into the repo
3. "Enforce invariants, not implementations." — give freedom within boundaries
4. "Corrections are cheap. Waiting is expensive." — high throughput changes everything

---

## APPENDIX A: KEY FILES

### AGENTS.md Template (Table of Contents — ~100 lines)

```markdown
# Agent Instructions

This file is your entry point. Follow pointers below. Do NOT try to memorize everything here.

## Architecture
See ARCHITECTURE.md for domain map and layer dependencies.
Layers: Types → Config → Repo → Service → Runtime → UI
Cross-cutting concerns enter ONLY via Providers interface.

## Design Principles
See docs/design-docs/core-beliefs.md for agent-first operating principles.

## Current Work
See docs/exec-plans/active/ for in-progress execution plans.
See docs/exec-plans/tech-debt-tracker.md for known issues.

## Quality Standards
See docs/QUALITY_SCORE.md for per-domain quality grades.

## Reference Docs
- docs/references/design-system-reference-llms.txt
- docs/FRONTEND.md
- docs/SECURITY.md

## Rules (Non-negotiable)
1. Parse data at boundaries — never assume shapes
2. No cross-layer imports (enforced by linter)
3. Structured logging only
4. File an issue if you notice something outside your current task scope
```

### WORKFLOW.md Template (Symphony Contract)

```yaml
---
tracker:
  kind: github
  project_slug: owner/repo
  active_states: ["Todo", "In Progress"]
  terminal_states: ["Done", "Closed", "Cancelled"]
polling:
  interval_ms: 30000
workspace:
  root: ~/symphony-workspaces
hooks:
  after_create: |
    git clone --depth 1 https://github.com/owner/repo.git .
    npm install
  before_run: |
    git pull --rebase origin main
agent:
  max_concurrent_agents: 5
  max_retry_backoff_ms: 300000
  max_concurrent_agents_by_state:
    "In Progress": 3
codex:
  turn_timeout_ms: 3600000
  stall_timeout_ms: 300000
---
# Agent Prompt

You are working on GitHub issue `{{ issue.number }}`: {{ issue.title }}

## Context
{{ issue.body }}

## Your Objectives (not a rigid checklist — use judgment)
1. Understand the issue fully before writing code
2. Follow Clean Architecture: Types → Config → Repo → Service → Runtime → UI
3. All changes must pass: `npm run lint && npm test`
4. Open a PR with: description of changes, test evidence, and any follow-up issues you noticed
5. If you encounter something outside scope, file a new issue — do NOT fix it inline

## Proof of Work Required
- PR description with what changed and why
- All CI checks green
- If UI change: screenshot or screen recording
```

---

## APPENDIX B: REPO STRUCTURE REFERENCE

Optimal repo structure for agent legibility (from OpenAI Harness Engineering):

```
AGENTS.md                    # Table of contents (~100 lines)
ARCHITECTURE.md              # Domain map + layer dependency rules
WORKFLOW.md                  # Symphony orchestration config

docs/
├── design-docs/
│   ├── index.md             # Indexed, with verification status
│   ├── core-beliefs.md      # Agent-first operating principles
│   └── ...
├── exec-plans/
│   ├── active/              # In-progress execution plans
│   ├── completed/           # Done plans (versioned)
│   └── tech-debt-tracker.md
├── generated/
│   └── db-schema.md         # Auto-generated, always fresh
├── product-specs/
│   ├── index.md
│   └── ...
├── references/
│   ├── design-system-reference-llms.txt
│   └── ...
├── DESIGN.md
├── FRONTEND.md
├── PLANS.md
├── QUALITY_SCORE.md         # Per-domain quality grades
├── RELIABILITY.md
└── SECURITY.md

src/
└── {domain}/
    ├── types/               # Layer 1 — no dependencies
    ├── config/              # Layer 2 — depends on types only
    ├── repo/                # Layer 3 — depends on types, config
    ├── service/             # Layer 4 — depends on types, config, repo
    ├── runtime/             # Layer 5 — depends on service down
    └── ui/                  # Layer 6 — depends on runtime down
```

---

## APPENDIX C: GLOSSARY

| Term                        | Definition                                                                                                                                   |
| --------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| **Harness Engineering**     | Designing the environment, feedback loops, and control systems surrounding an AI agent. The new engineer = harness designer, not code writer |
| **Agent Legibility**        | The agent's ability to reason about the codebase from the repo itself. "What agents can't see doesn't exist"                                 |
| **AGENTS.md as ToC**        | AGENTS.md is a table of contents ~100 lines, not an encyclopedia. Source of truth lives in docs/                                             |
| **Taste Invariants**        | Small set of rules encoding the team's engineering standards — enforced mechanically by custom linters                                       |
| **Progressive Disclosure**  | Agent starts with a small, stable entry point → is directed to where details live. Not overwhelmed                                           |
| **Symphony**                | Open-source SPEC.md-based orchestrator. Turns issue tracker into a control plane for coding agents                                           |
| **WORKFLOW.md**             | Repo-owned policy file. Teams version-control agent prompts + runtime settings alongside code                                                |
| **Proof of Work**           | Evidence the agent has completed work: CI green, video walkthrough, PR review packet                                                         |
| **Objectives-Based Agents** | Assign goals, not rigid state transitions. "Give them tools and context and let them cook"                                                   |
| **Garbage Collection**      | Recurring background agents scan for drift, stale docs, bad patterns → open targeted fix-up PRs                                              |
| **Golden Principles**       | Opinionated mechanical rules keeping the codebase consistent — enforced via scheduled background agents                                      |

---

## APPENDIX D: RESOURCES

### Harness Engineering
- [OpenAI: Harness Engineering — leveraging Codex in an agent-first world](https://openai.com/index/harness-engineering/)
- [Execution Plans Cookbook](https://cookbook.openai.com/articles/codex_exec_plans)
- [Parse, don't validate (Lexi Lambda)](https://lexi-lambda.github.io/blog/2019/11/05/parse-don-t-validate/)
- [ARCHITECTURE.md pattern (matklad)](https://matklad.github.io/2021/02/06/ARCHITECTURE.md.html)

### Symphony
- [OpenAI: An open-source spec for Codex orchestration: Symphony](https://openai.com/index/open-source-codex-orchestration-symphony/)
- [Symphony GitHub Repository](https://github.com/openai/symphony)

### Clean Architecture
- [Clean Architecture — Robert C. Martin](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html)

### UI
- [shadcn/ui](https://ui.shadcn.com)
