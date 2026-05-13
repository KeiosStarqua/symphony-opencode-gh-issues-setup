# docs/ — System of record

This directory is the **system of record** for everything an agent needs to
reason about the project beyond the code itself. Following the
[harness engineering](https://openai.com/index/harness-engineering/) playbook:
**what isn't in the repo doesn't exist** to a Codex/OpenCode agent.

## Layout

| Path                        | Purpose                                                          |
| --------------------------- | ---------------------------------------------------------------- |
| `design-docs/`              | Versioned design decisions + agent-first operating principles    |
| `exec-plans/active/`        | In-progress execution plans (one file per plan)                  |
| `exec-plans/completed/`     | Archived execution plans (don't delete — agents read history)    |
| `exec-plans/tech-debt-tracker.md` | Open known debt with severity + remediation hints           |
| `product-specs/`            | User-facing feature specs (the *what* and *why*)                 |
| `references/`               | `*-llms.txt` style condensed external docs pulled in-repo        |
| `generated/`                | Auto-generated reference (DB schemas, OpenAPI, etc.) — DO NOT hand-edit |

## Top-level documents

| File                         | Purpose                                                |
| ---------------------------- | ------------------------------------------------------ |
| [`DESIGN.md`](DESIGN.md)     | Design system + visual language for the Next.js app    |
| [`FRONTEND.md`](FRONTEND.md) | Frontend conventions (React 19, Next 16, Tailwind 4)   |
| [`PLANS.md`](PLANS.md)       | How to write + execute plans in this repo              |
| [`PRODUCT_SENSE.md`](PRODUCT_SENSE.md) | Product principles + user mental model       |
| [`QUALITY_SCORE.md`](QUALITY_SCORE.md) | Per-domain quality grades + gaps             |
| [`RELIABILITY.md`](RELIABILITY.md)     | SLOs, error budgets, retry/backoff norms     |
| [`SECURITY.md`](SECURITY.md)           | Secrets, token scopes, threat model basics   |

## Conventions

- **Atomic Markdown.** One concern per file. Cross-link aggressively. If a
  file grows past ~400 lines, split it.
- **Cross-links use repo-relative paths** (no absolute URLs to GitHub) so
  the docs are usable both online and inside agent contexts.
- **Mark stale docs explicitly.** Add `> **Status:** stale (yyyy-mm-dd)` at
  the top rather than deleting; the doc-gardening agent will propose fixes.
- **Front-matter optional.** Prefer plain Markdown with H1 titles.
