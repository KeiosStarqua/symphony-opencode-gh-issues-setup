---
marp: true
theme: uncover
headingDivider: 1
paginate: true
---

# Session 3
## OpenCode CLI & Web
### Maximizing Speed

Week 1 · Friday · 120 mins

---

# OpenCode Ecosystem

| Tool | Best For |
|------|----------|
| CLI | Scripted, non-interactive sessions |
| Web UI | Visual monitoring, parallel session management |

Both use the same **App-Server Protocol** under the hood.

---

# App-Server Protocol

JSON-RPC over stdio — the same protocol **Symphony** uses to spawn agents.

```json
{"method": "session.create", "params": {"model": "claude"}}
{"method": "message.send", "params": {"text": "scaffold the project"}}
```

---

# @mention Strategy

Context injection for precision:

```
@AGENTS.md @ARCHITECTURE.md
Add a forgot-password feature to the auth service.
```

What the agent now knows:
- Repo structure
- Boundary rules
- Where the auth layer lives

---

# Parallel Sessions

Run 3 agents simultaneously:
- Agent A → auth service
- Agent B → UI components
- Agent C → tests

Clean Architecture makes this **safe**.

---

# Live Comparison

| Without Harness | With Harness |
|-----------------|-------------|
| Code dumped in `index.ts` | Placed in correct layer |
| No tests added | Structural test passes |
| Linter not consulted | Biome enforces boundaries |

---

# Lab: Scaffold with OpenCode

1. Use OpenCode to scaffold the CA project from Session 1
2. Inject AGENTS.md + docs/ as context with @mention
3. Run a parallel session (2 agents at once)
4. Test enforcement with intentionally bad prompts — watch the harness catch violations

---

# Anti-Patterns to Avoid

- Injecting too much context (agent hits limits)
- No session persistence — losing multi-turn memory
- Running agents without the harness active
- Treating CLI output as final — always validate in CI

---

# Key Concepts

- **OpenCode CLI** — fast, scriptable agent sessions
- **Context Injection** — @mention to inject knowledge
- **App-Server Protocol** — JSON-RPC, same as Symphony
- **Parallel Sessions** — multiple agents, one clean CA repo

---

# Deliverable

- CA project scaffolded by OpenCode with harness active
- Parallel session logs documented
- Evidence: intentionally bad prompt caught by linter

---

# Mental Model

> *"Humans steer. Agents execute."*

Context injection = steering with precision.

---

# Week 1 Complete

You now have:
- ✅ Clean Architecture skeleton
- ✅ Agent-legible repo (AGENTS.md + docs/)
- ✅ OpenCode workflow with harness active

---

# Next Session

**Session 4 · Monday**
Taste Invariants — Quality Gates Agents Cannot Bypass
