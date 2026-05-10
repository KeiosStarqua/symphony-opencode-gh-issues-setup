---
marp: true
theme: uncover
headingDivider: 1
paginate: true
---

# Session 7
## Symphony
### Multi-Agent Orchestration at Scale

Week 3 · Monday · 120 mins

---

# Context Switching Is the Real Bottleneck

Human engineers can juggle **3-5 sessions** before quality drops.

Symphony inverts the model:
> Agents **pull from the issue tracker** instead of being supervised.

---

# Results

**+500% landed PRs** in the first 3 weeks at OpenAI.

One engineer made 3 significant code changes **from a cabin with weak Wi-Fi** — using only the Linear mobile app.

---

# The Inversion

| Traditional | Symphony |
|-------------|----------|
| Engineer supervises each agent | Agent reads issues, acts autonomously |
| Manual status checks | Issue tracker = control plane |
| 3-5 parallel agents (human limit) | Unlimited parallel agents |

---

# WORKFLOW.md

Repository-owned policy file — version-controlled alongside code.

```yaml
tracker:
  kind: github
  project_slug: owner/42
  active_states: [Todo, In Progress]
  terminal_states: [Done, Cancelled]

agent:
  max_concurrent_agents: 5
  command: opencode app-server
```

---

# Key WORKFLOW.md Fields

- `active_states` / `terminal_states` — issue lifecycle
- `max_concurrent_agents` — throughput limit
- `after_create` hook — run scripts on workspace creation
- `max_concurrent_agents_by_state` — fine-grained throttling

---

# Proof of Work

Agents provide **verifiable evidence** before PR is reviewed:

1. ✅ CI green
2. 📹 Video walkthrough of the feature
3. 📋 PR review packet (complexity, test coverage)

PMs file issues → receive video of feature working.

---

# Objectives-Based Agents

> *"Treating agents as rigid state machine nodes doesn't work."*

Assign **objectives**, not transitions.

> *"Give them tools and context and let them cook."*

---

# Lab: Symphony Runner with GitHub Actions

1. Write `WORKFLOW.md` for your repo
2. Spawn OpenCode agents per issue
3. Test with 3 parallel issues
4. Simulate CI failure → agent self-heals (rebases, retries)
5. Agent creates a **child issue** for out-of-scope improvements

---

# Self-Healing Pipeline

```
CI fails
   ↓
Agent reads failure logs
   ↓
Rebases or fixes code
   ↓
Re-runs CI
   ↓
Opens PR when green
```

---

# When to Use What

| Symphony | Interactive Sessions |
|----------|----------------------|
| Bulk routine work | Ambiguous / judgment tasks |
| Well-defined issues | Exploratory research |
| CI-driven validation | Design decisions |

---

# Key Concepts

- **Issue Tracker as Control Plane** — GitHub Issues = state machine
- **WORKFLOW.md Contract** — repo-owned, version-controlled policy
- **Objectives-Based Agents** — intent, not transitions
- **Proof of Work** — CI + video + PR review packet

---

# Deliverable

- Working Symphony orchestrator
- GitHub Issues + WORKFLOW.md + parallel agents
- Self-healing CI demo (rebase + retry on failure)
- Child issue creation for out-of-scope work

---

# Mental Model

> *"Humans steer. Agents execute."*

At scale: issue tracker steers. Agents execute everything.

---

# Next Session

**Session 8 · Wednesday**
shadcn/ui — Beautiful Web Without the "AI Feeling"
