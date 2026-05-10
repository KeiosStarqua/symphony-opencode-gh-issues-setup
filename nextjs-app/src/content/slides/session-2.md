---
marp: true
theme: uncover
headingDivider: 1
paginate: true
---

# Session 2
## Harness Engineering
### Designing the Environment for Agents

Week 1 · Wednesday · 120 mins

---

# The Core Insight

> **"What agents can't see doesn't exist."**

Knowledge in Slack is invisible to agents.
Encode everything into the repo.

---

# Agent = Model + Harness

The model provides **intelligence**.

The harness provides **hands, eyes, memory, and safety boundaries**.

When an agent fails → ask *"what capability is missing?"*, not *"try harder."*

---

# OpenAI's Results

A 3-person team:
- Empty repository, late August 2025
- **Zero manually-written code**
- **1 million lines** in 5 months
- Estimated **10× faster** than by hand

---

# AGENTS.md: Table of Contents

**Not** an encyclopedia — a **table of contents** (~100 lines).

```markdown
# Agent Instructions

## Architecture
See ARCHITECTURE.md for domain map and layer dependencies.

## Current Work
See docs/exec-plans/active/ for in-progress execution plans.

## Rules (Non-negotiable)
...
```

---

# Why Monolithic AGENTS.md Fails

- Agents hit context limits
- Stale information buries fresh instructions
- No progressive disclosure — everything or nothing

---

# The docs/ Structure

```
docs/
  design-docs/
  exec-plans/
    active/
    completed/
  references/
    llms.txt
```

---

# Progressive Disclosure Pattern

1. AGENTS.md — entry point, pointers only
2. ARCHITECTURE.md — domain map
3. design-docs/ — decisions with rationale
4. exec-plans/ — active work in progress

---

# Lab

1. Build the full `docs/` structure
2. Write a lean AGENTS.md with pointers
3. Test: can a new agent onboard from AGENTS.md alone in **under 5 minutes**?

---

# Feedforward vs Feedback Controls

| Feedforward | Feedback |
|-------------|----------|
| Rules before the agent acts | Tests after the agent acts |
| AGENTS.md, architecture docs | Linters, CI, code review |
| Steer intent | Correct behaviour |

---

# Key Concepts

- **Agent Legibility** — repo structured for agent navigation
- **Progressive Disclosure** — entry point + deep dives
- **Repository as System of Record** — Slack/Notion = invisible
- **Harness Engineering** — Model + Harness = reliable agent

---

# Deliverable

- `AGENTS.md` (~100 lines) — pointers, not prose
- `docs/` structure — indexed knowledge base
- Test: new agent onboards in < 5 minutes

---

# Mental Model

> *"What agents can't see doesn't exist."*
> Encode everything into the repo.

---

# Next Session

**Session 3 · Friday**
OpenCode CLI & Web — Maximizing Speed
