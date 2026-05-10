---
marp: true
theme: uncover
headingDivider: 1
paginate: true
---

# Session 9
## Capstone
### From Issue to Deployed Product

Week 3 · Friday · 120 mins

---

# The Goal

**Engineer writes 0 lines of code.**

Only steers:
- Files issues
- Reviews proof of work
- Approves merges

---

# Production Readiness Checklist

- [ ] New agent can onboard from AGENTS.md in < 5 minutes
- [ ] All Golden Principles encoded
- [ ] WORKFLOW.md tested with real issues
- [ ] shadcn/ui tokens in place
- [ ] CI pipeline green on clean branch

---

# The Full Flow

```
Create Issue
   ↓
Symphony picks up
   ↓
OpenCode executes
   ↓
CA linters enforce
   ↓
Proof of Work (CI + video)
   ↓
PR review → auto-merge
   ↓
Deploy
```

---

# Demo: End-to-End in 15 Minutes

Watch the full flow live:

1. PM files issue in GitHub
2. Symphony claims it within 30 seconds
3. OpenCode scaffolds the feature in the CA structure
4. Biome catches a boundary violation → agent self-corrects
5. CI goes green → video generated
6. PR auto-merged → deployed

---

# Lab: Your MVP Feature

Pick one feature for your project.
Execute the full flow.

**Goal: 0 lines of code written by you.**

Track:
- Time from issue filed to PR open
- Number of CI retries (should trend to 0)
- PRs landed per engineer per hour

---

# Showcase

Each student demos their project:

- What did Symphony build?
- How many PRs landed?
- What would you change in the harness?

---

# Measuring Throughput

> *"The perceived cost of each code change drops to near zero."*

| Before | After (Symphony + Harness) |
|--------|---------------------------|
| 3-5 PRs/engineer/week | 15-30 PRs/engineer/week |
| Human supervises each agent | Human reviews proof of work |
| Context switching = bottleneck | Issue tracker = control plane |

---

# What You've Built Over 9 Sessions

1. ✅ Clean Architecture skeleton (Session 1)
2. ✅ Agent-legible repo — AGENTS.md + docs/ (Session 2)
3. ✅ OpenCode workflow with harness (Session 3)
4. ✅ Taste Invariants — 5 quality gates (Session 4)
5. ✅ Observability + MCP tools (Session 5)
6. ✅ Automated Garbage Collection (Session 6)
7. ✅ Symphony orchestrator (Session 7)
8. ✅ shadcn/ui dashboard (Session 8)
9. ✅ Deployed MVP — 0 lines written (Session 9)

---

# The Four Mental Models

1. *"Humans steer. Agents execute."*
2. *"What agents can't see doesn't exist."*
3. *"Enforce invariants, not implementations."*
4. *"Corrections are cheap. Waiting is expensive."*

---

# Key Concepts

- **End-to-End Integration** — CA + Harness + Symphony + shadcn/ui
- **Production Harness** — all invariants encoded and enforced
- **Proof of Work** — CI + video + PR review packet
- **Engineer as Environment Designer** — humans steer, agents execute

---

# Deliverable

A fully deployed MVP where:
- The engineer wrote 0 lines of code
- Clean Architecture enforced throughout
- Symphony handled all task orchestration
- shadcn/ui ensured consistent, on-brand UI

---

# Congratulations

You are no longer a code writer.

You are an **environment designer**.

*The future of engineering is here.*
