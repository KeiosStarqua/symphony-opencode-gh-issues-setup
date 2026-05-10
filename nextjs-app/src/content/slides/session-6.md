---
marp: true
theme: uncover
headingDivider: 1
paginate: true
---

# Session 6
## Garbage Collection & Drift Prevention

Week 2 · Friday · 120 mins

---

# The Problem: AI Slop

Agents replicate existing patterns — **including bad ones**.

OpenAI spent every Friday (20% of the week) cleaning up AI slop.

That didn't scale.

---

# The Solution

**Golden Principles + Automated Garbage Collection**

Treat technical debt like a **high-interest loan**:
Pay it down continuously, not in painful bursts.

---

# Golden Principles (Examples)

1. Prefer shared utilities over hand-rolled helpers
2. Validate at boundaries, never probe data YOLO-style
3. No duplicated types — one canonical definition per domain
4. New modules must include structural tests on creation
5. Doc freshness checked weekly — stale docs flagged

---

# The Doc-Gardening Agent

Daily scheduled scan:

1. Scan for dead code, duplicates, complexity, stale docs
2. Open targeted **fix-up PRs** automatically
3. Track quality grades per domain/layer

---

# Quality Grades

```
Domain          | Grade | Issues
----------------|-------|--------
auth/           |  A    | 0
user/           |  B    | 3 warnings
notifications/  |  C    | 7 issues (stale docs, complexity)
```

Agents use grades to **prioritize** what to clean next.

---

# Lab: Automated Garbage Collection

GitHub Actions cron job:

```yaml
on:
  schedule:
    - cron: '0 2 * * *'   # 2am daily
```

Steps:
1. Dead code scan
2. Duplicate detection
3. Complexity analysis
4. Doc freshness check
5. Agent creates targeted refactoring PRs

---

# Auto-Merge for Trivial Cleanup

Configure auto-merge for low-risk PRs:

- Rename a variable to match naming convention
- Remove unreachable dead code
- Update stale link in a doc

CI green + tiny diff = auto-merge. No human needed.

---

# Merge Philosophy at High Throughput

> *"Corrections are cheap. Waiting is expensive."*

At high PR throughput:
- Review human-judgment changes carefully
- Auto-merge deterministic cleanup
- Quality grades tell you where to focus

---

# Key Concepts

- **Golden Principles** — shared utilities, validate at edges
- **Doc-Gardening Agent** — daily scan + auto-remediation PRs
- **Quality Grades** — per-domain scoring, tracked over time
- **Automated Drift Detection** — cron job catches deviations

---

# Deliverable

- GitHub Actions cron job (dead code + duplicates + complexity + docs)
- Agent creates targeted refactoring PRs
- Auto-merge configured for trivial cleanup
- Quality grade tracking per domain

---

# Mental Model

> *"Corrections are cheap. Waiting is expensive."*

Automate the cleanup. Focus humans on direction.

---

# Week 2 Complete

You now have:
- ✅ Taste Invariants (quality gates)
- ✅ Observability (agent self-validation)
- ✅ Garbage Collection (automated drift prevention)

---

# Next Session

**Session 7 · Monday**
Symphony — Multi-Agent Orchestration at Scale
