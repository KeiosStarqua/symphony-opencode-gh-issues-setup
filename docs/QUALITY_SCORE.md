# QUALITY_SCORE

> Per-domain architectural quality grades.
> **Status:** seed. Update at every retro.

---

## Why this exists

Agents replicate patterns — including bad ones. Without an explicit grade
per area, drift is invisible until it's expensive. This page is the
agent-readable signal of "where to be careful" and "where to clean up
opportunistically".

Grades are **subjective but written down**. They are revised at every
weekly retro. Cells reference the doc or directory that justifies the grade.

---

## Grading scale

| Grade | Meaning                                                            |
| ----- | ------------------------------------------------------------------ |
| A     | Clean. Adheres to layered model + docs are current. Imitate freely. |
| B     | Mostly clean. Small known gaps; safe to extend.                    |
| C     | Mixed. Patterns inconsistent; check before copying.                |
| D     | Crufty. Refactor before extending. File a tech-debt entry.         |
| F     | Broken or unowned. Do not extend until rewritten.                  |

---

## Current grades

| Area                          | Grade | Notes                                                  |
| ----------------------------- | ----- | ------------------------------------------------------ |
| `symphony/` (Python)          | A     | Read-only; humans own it. Stable platform.             |
| `nextjs-app/src/app/`         | B     | App Router routes solid; some routes pre-feature-folder. |
| `nextjs-app/src/features/`    | —     | Convention introduced; folder not yet populated.       |
| `nextjs-app/src/components/`  | C     | Mix of cross-feature primitives and one-off components. |
| `nextjs-app/src/lib/`         | B     | `course.ts`, `marp.ts`, `utils.ts` are tight.          |
| `nextjs-app/src/content/`     | A     | Markdown-only; trivially correct.                      |
| `.github/workflows/`          | B     | Five workflows; some duplicate setup steps.            |
| `docs/`                       | B     | Index + design-docs in place; product-specs sparse.    |

---

## How to update

At every retro (weekly or per-milestone):

1. Re-grade each row honestly. Write down the **evidence** (a file path,
   a PR, a metric).
2. If a grade dropped, open a tech-debt entry that links back to this page.
3. If a grade rose, note the PR that caused it.
4. Commit the update with a one-line message: `docs: quality grades <date>`.

---

## See also

- [`exec-plans/tech-debt-tracker.md`](exec-plans/tech-debt-tracker.md)
- [`design-docs/core-beliefs.md`](design-docs/core-beliefs.md) — §8 garbage collect continuously
- [`../ARCHITECTURE.md`](../ARCHITECTURE.md)
