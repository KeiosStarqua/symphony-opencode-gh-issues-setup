# PLANS

> How execution plans are written, executed, and archived in this repo.
> **Status:** active. Last verified 2026-05-13.

---

## What an execution plan is

An **execution plan** is a markdown file that describes a multi-step change
that doesn't fit in a single issue. It lives in `docs/exec-plans/active/`
while in flight and moves to `docs/exec-plans/completed/` on done.

Plans exist because:

- A single issue is not enough scope to coordinate 5–20 PRs.
- Future agents need to read **why** a sequence of changes happened.
- Humans need a single page to steer at the strategy level.

If the work fits in one PR, **don't write a plan** — just open the issue.

---

## File convention

```
docs/exec-plans/
├── active/
│   └── <yyyy-mm-dd>-<short-kebab-name>.md
├── completed/
│   └── <yyyy-mm-dd>-<short-kebab-name>.md
└── tech-debt-tracker.md
```

Naming: prefix with the date the plan was opened so chronological listing
is meaningful.

---

## Plan template

```markdown
# <Title>

> **Status:** active | paused | completed
> **Owner:** <human or agent>
> **Opened:** yyyy-mm-dd
> **Closed:** yyyy-mm-dd (if applicable)

## Goal

One paragraph. The user-visible or system-visible outcome.

## Non-goals

Bullet list. Things this plan deliberately does not do.

## Constraints

- Hard constraints (security, perf budgets, deadlines)
- Soft constraints (preferences)

## Approach

The chosen path, with a short justification vs. alternatives.

## Workstreams

| # | Workstream | Issue(s) | Owner | Status |
| - | ---------- | -------- | ----- | ------ |

## Open questions

- Things that block progress.

## Decisions log

- yyyy-mm-dd: <decision> — <rationale>

## Done criteria

A checklist that lets any agent verify "is this plan finished?"
```

---

## Lifecycle

1. **Draft.** Open the file in `active/` with `Status: active` and at least
   the Goal, Constraints, and a first Workstream.
2. **Decompose.** Use the `to-issues` skill (or do it manually) to split
   the plan into independently grabbable issues. Link them in the Workstreams
   table.
3. **Execute.** Symphony picks up the issues. The plan owner updates the
   Workstreams table as PRs land.
4. **Decide in writing.** Every meaningful decision goes into the Decisions
   log with a date and one-line rationale.
5. **Complete.** When all Done criteria are checked, set
   `Status: completed`, fill `Closed`, and `git mv` to `completed/`.

---

## When a plan is paused

Set `Status: paused` and add a "Pause reason" section. Do **not** delete
or move the file. Paused plans are valuable history.

---

## Tech-debt tracker

`docs/exec-plans/tech-debt-tracker.md` is the **append-only log** of
known debt. Each entry has a severity and a remediation hint. The
code-cleanup agent uses it as a worklist.

> Adding a TODO to code without an entry here is a discouraged pattern.
> The agent loses context; the tracker keeps it.

---

## See also

- [`exec-plans/tech-debt-tracker.md`](exec-plans/tech-debt-tracker.md)
- [`product-specs/index.md`](product-specs/index.md)
- [`design-docs/symphony-lifecycle.md`](design-docs/symphony-lifecycle.md)
