---
marp: true
theme: uncover
headingDivider: 1
paginate: true
---

# Session 1
## Clean Architecture for Multi-Agent Environments

Week 1 · Monday · 120 mins

---

# The Problem

*"I'm going to ask an AI agent to add a 'forgot password' feature here. Where do you think it'll put the code?"*

---

# What We Observed

When everything lives in `index.ts`:

- Agent dumps new code at the bottom
- Imports crisscross every layer
- The next agent can't tell what's what

---

# Naming the Problem

> "The agent failed because ___"

Common answers:
- "It didn't know where things belong"
- "Everything was in one place"

That's exactly what **Clean Architecture** was built to solve.

---

# The 6-Layer Stack

```
Types → Config → Repo → Service → Runtime → UI
```

Each layer can only import **downward** — never upward.

---

# Why Agents Love This

- Clear machine-readable boundaries
- Multiple agents work in parallel without conflicts
- A boundary violation triggers the linter — agents self-correct

---

# Lab: Build the Structure

1. Scaffold 6 folders: `types/`, `config/`, `repo/`, `service/`, `runtime/`, `ui/`
2. Enable TypeScript strict mode + Biome boundary rules
3. Migrate the messy `index.ts` into the right layers
4. Write one test: no `ui/` file imports from `repo/`

---

# Live Demo

Watch Biome block a bad import in real time.

> A boundary violation becomes an **agent-readable error** — not a human review comment.

---

# Reflect

*"If we ran the same agent prompt — 'add a forgot password feature' — on your new structure, what would happen differently?"*

---

# Key Concepts

- **Dependency Rule** — dependencies point inward only
- **Module Isolation** — layers communicate through defined interfaces
- **6-Layer Stack** — Types → Config → Repo → Service → Runtime → UI
- **Agent-Friendly Boundaries** — machine-readable, linter-enforced

---

# Deliverable

A CA-compliant project skeleton with:
- Biome boundary rules
- TypeScript strict mode
- One structural test confirming no cross-layer imports

---

# Mental Model

> *"Humans steer. Agents execute."*

Your job is to design the boundaries — agents fill them in.

---

# Next Session

**Session 2 · Wednesday**
Harness Engineering — Designing the Environment for Agents
