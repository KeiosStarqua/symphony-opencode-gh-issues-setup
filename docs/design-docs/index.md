# Design docs index

Design documents are **versioned, opinionated decisions** about how this
system works. They are the agent's onboarding material — the thing a new
Codex run reads when it doesn't yet know what "good" looks like here.

## Core operating principles

| Doc                                              | What it covers                                  |
| ------------------------------------------------ | ----------------------------------------------- |
| [`core-beliefs.md`](core-beliefs.md)             | Agent-first invariants this repo is built on    |
| [`symphony-lifecycle.md`](symphony-lifecycle.md) | How an issue becomes a merged PR via Symphony   |

## Verification status

| Doc                  | Last verified | Verified by |
| -------------------- | ------------- | ----------- |
| `core-beliefs.md`    | 2026-05-13    | Codex       |
| `symphony-lifecycle.md` | 2026-05-13 | Codex       |

> **Verification** means: an agent (or human) read the doc end-to-end and
> confirmed it matches the current code. Drift is inevitable; verification
> resets the clock.

## Adding a new design doc

1. Create `docs/design-docs/<short-kebab-name>.md`.
2. Start with H1 title, a 1-sentence summary, and a `**Status:**` line.
3. Cross-link from this index and from any code that implements it.
4. If it changes a core belief, **update `core-beliefs.md` in the same PR**.
