---
marp: true
theme: uncover
headingDivider: 1
paginate: true
---

# Session 4
## Taste Invariants
### Quality Gates Agents Cannot Bypass

Week 2 · Monday · 120 mins

---

# What Are Taste Invariants?

A **small set of opinionated rules** that encode team standards.

Not style guides.
Not suggestions.
**Non-negotiable constraints baked into the toolchain.**

---

# Real OpenAI Examples

1. Parse-don't-validate at boundaries
2. Structured logging only (no `console.log`)
3. Naming conventions enforced by linter
4. File size limits (auto-flag large files)
5. No cross-layer imports

---

# Positive Prompt Injection

> Linter error messages as **remediation instructions**.

```
ERROR: Direct import from 'repo/' in 'ui/' is not allowed.
Hint: Access data through a Service layer function instead.
See docs/design-docs/clean-architecture.md#dependency-rule
```

Agent reads the error → self-corrects → no human needed.

---

# The Pipeline

```
Code Push
   ↓
Biome (boundary rules + style)
   ↓
TypeScript strict (no `any`)
   ↓
Vitest (coverage threshold)
   ↓
GitHub Actions CI
   ↓
PR blocked or green
```

---

# Lab: 5 Taste Invariants

1. **No cross-layer imports** (Biome custom rule)
2. **Parse-don't-validate at boundaries** (Zod schemas)
3. **No `any` type** (TypeScript `strict: true`)
4. **Structured logging only** (ban `console.log`)
5. **Naming conventions** (Biome naming rule)

Each error includes an agent-readable remediation hint.

---

# Demo: Agent Self-Corrects

1. Agent generates code with `console.log`
2. CI runs — Biome flags it with remediation hint
3. Agent reads the hint, replaces with structured logger
4. CI passes — no human intervention

---

# "Enforce Invariants, Not Implementations"

Give agents **freedom** inside the constraints.

Don't prescribe HOW to implement a feature.
DO enforce WHAT the result must look like.

---

# Key Concepts

- **Taste Invariants** — small, opinionated, non-negotiable rules
- **Positive Prompt Injection** — errors as agent self-correction hints
- **Custom Linters** — Biome rules for architectural boundaries
- **Parse-Don't-Validate** — validate at the edge, trust inside

---

# Deliverable

- Custom Biome rules (5 taste invariants)
- Vitest structural tests
- CI pipeline — linter failure blocks PR
- Each error includes an agent-readable remediation hint

---

# Mental Model

> *"Enforce invariants, not implementations."*

Give freedom within boundaries.

---

# Next Session

**Session 5 · Wednesday**
Application Legibility — Observability as Agent Context
