---
marp: true
theme: uncover
headingDivider: 1
paginate: true
---

# Session 5
## Application Legibility
### Observability as Agent Context

Week 2 · Wednesday · 120 mins

---

# The Real Bottleneck

Not code throughput.

**Human QA capacity.**

The fix: make the app **legible to agents** so they can QA themselves.

---

# Agents Need Eyes

What agents need to self-validate:

- Structured logs (not raw `console.log`)
- Runtime metrics (startup time, response time)
- Screenshot diffs for UI changes
- MCP tools exposing live app state

---

# Example Power Prompt

> *"Ensure service startup completes in under 800ms."*

Agent flow:
1. Reads structured logs → identifies slow module
2. Diagnoses bottleneck
3. Fixes it
4. Verifies startup time in logs
5. Opens PR — CI green

**Zero human QA steps.**

---

# Git Worktree Isolation

One isolated dev instance per task:

```bash
git worktree add ../task-42 -b feature/task-42
```

- Agent A works in worktree `task-42`
- Agent B works in worktree `task-43`
- No shared mutable state

---

# Structured Logging

```typescript
// ❌ Not legible to agents
console.log("Server started");

// ✅ Legible to agents
logger.info({ event: "server.start", durationMs: 234, port: 3000 });
```

Agent can query: *"show me all events where durationMs > 800"*

---

# MCP Skills

Model Context Protocol tools that expose app state:

```typescript
server.registerTool("get_startup_logs", async () => {
  return readStructuredLogs({ event: "server.start", limit: 10 });
});
```

OpenCode calls this tool → agent gets live data without scraping logs.

---

# Lab

1. Set up git worktree isolation
2. Add structured logging (OpenTelemetry or pino)
3. Write one MCP skill exposing logs to OpenCode
4. Test: agent self-diagnoses and fixes a seeded performance issue

---

# When Is Human QA Still Needed?

| Agent QA | Human QA |
|----------|----------|
| Performance regressions | Ambiguous requirements |
| Structural violations | UX judgement calls |
| Known edge cases | New feature direction |
| Automated screenshot diffs | Accessibility review |

---

# Key Concepts

- **Application Legibility** — app structured for agent inspection
- **Git Worktree Isolation** — one instance per agent task
- **MCP Skills** — tools that expose live app state to agents
- **Observability as Agent Context** — logs + metrics as agent "eyes"

---

# Deliverable

- App with per-worktree isolation
- Structured observability (OpenTelemetry)
- MCP tool for agent self-validation
- Evidence: agent self-diagnosed and fixed a seeded issue

---

# Mental Model

> *"What agents can't see doesn't exist."*

If you can observe it, agents can fix it.

---

# Next Session

**Session 6 · Friday**
Garbage Collection & Drift Prevention
