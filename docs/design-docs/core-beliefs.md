# Core beliefs

> **Status:** active. Last verified 2026-05-13.

These are the operating principles that shape every decision in this repo.
They are deliberately short, opinionated, and enforced — not suggestions.

If you find yourself wanting to break one of these, **stop and write a new
design doc** explaining why. Do not silently violate.

---

## 1. Humans steer, agents execute

The valuable work humans do here is **specifying intent, designing
environments, and validating outcomes** — not typing code.

Agents (Codex, OpenCode) write the code. Humans:

- prioritise issues
- translate user feedback into acceptance criteria
- maintain the harness (this doc, lints, hooks, `AGENTS.md`)
- approve PRs only when judgment is required

When an agent struggles, the answer is almost never "try harder." The answer
is **"what capability is missing, and how do we make it legible and
enforceable?"** — then ask the agent to add it.

## 2. Agent legibility is the goal

The repo is optimised first for **the agent's** ability to navigate, reason,
and ship correctly. Human stylistic preferences come second.

What this implies:

- Prefer **boring, well-documented dependencies** (Next.js, Tailwind, Zod) over
  cleverer ones the agent can't model.
- Favour **abstractions that fit in-repo** over opaque external SDKs. Sometimes
  reimplementing a 30-line helper beats pulling a package the agent can't see.
- **Markdown beats Slack.** If a decision lives in chat, it's invisible.
  Encode it in `docs/`.

## 3. The repo is the system of record

What isn't in the repo doesn't exist to the agent. Therefore:

- Design decisions live in `docs/design-docs/`
- Plans live in `docs/exec-plans/`
- Product specs live in `docs/product-specs/`
- External library guidance lives in `docs/references/<lib>-llms.txt`

The recurring **doc-gardening agent** scans for stale or contradicted docs
and opens fix-up PRs. Don't rely on humans to remember what was decided.

## 4. AGENTS.md is a map, not an encyclopedia

`AGENTS.md` is a ~200-line table of contents. It points to the deep
sources of truth. We deliberately resist stuffing it with rules:

- Context is scarce. A giant `AGENTS.md` crowds out the task.
- "Everything important" = "nothing important." The agent stops navigating.
- Monolithic manuals rot. Tiny indexed docs are easier to keep fresh.

## 5. Enforce invariants, not implementations

Codify the **boundaries** that must hold. Leave the **interior** to the agent.

- ✅ "Data crossing a layer boundary is parsed by Zod."
- ❌ "Use Zod for X, Yup for Y, manual checks for Z."

Custom lints (Codex-generated, of course) check the boundaries. Within them,
the agent picks the implementation. If we don't like the output, we promote
the rule into a lint — we don't add another sentence to `AGENTS.md`.

## 6. Strict layers, predictable structure

Agents thrive on rigid architecture. Per-domain layering
(Types → Config → Repo → Providers → Service → Runtime → UI) is enforced
mechanically. See [`ARCHITECTURE.md`](../../ARCHITECTURE.md).

## 7. Throughput beats perfection

Symphony lets agents open ~3+ PRs per engineer per day. To match that:

- **Short-lived branches.** No long-running feature branches.
- **Test flakes get a re-run, not a hostage situation.**
- **Small PRs.** One concern per PR; split aggressively.
- **Auto-merge** when CI + agent review pass; human review only when needed.

This would be irresponsible at low throughput. At ours, it's correct.

## 8. Garbage collect continuously

Agents replicate existing patterns — including the bad ones. Drift compounds.

Mitigations:

- A scheduled "doc-gardening" Codex run scans for stale docs daily.
- A scheduled "code-cleanup" run scans for slop (duplicate helpers,
  inconsistent naming, dead exports) and opens small refactor PRs.
- Most cleanup PRs auto-merge in under a minute.

Tech debt is a **high-interest loan**. Pay daily, never in bursts.

## 9. No manually-written Python

Symphony's Python orchestrator is owned by humans only. Agents do not edit
files under `symphony/` or `pyproject.toml`. To change orchestrator
behaviour, file an issue.

## 10. Every change is a PR; co-author TaQuangKhoi

No direct commits to `main`. Every commit lists `TaQuangKhoi` as co-author.
PR descriptions explain **why**, not just **what**.

---

## Tension log

When two beliefs collide, document the tradeoff here so future agents know
what to weigh.

- *Throughput vs. polish:* polish loses unless polish is encoded as a lint.
- *Legibility vs. brevity in `AGENTS.md`:* brevity wins; depth lives in `docs/`.
- *Reusing libraries vs. in-repo helpers:* in-repo wins when the upstream
  surface is opaque or weakly typed.
