# AGENTS.md

> **Map for agents. Humans steer. Agents execute.**
>
> This file is a ~200-line table of contents — not an encyclopedia. Depth
> lives in [`ARCHITECTURE.md`](ARCHITECTURE.md) and [`docs/`](docs/).
> Inspired by OpenAI's [harness engineering](https://openai.com/index/harness-engineering/) playbook.

---

## Read first (in order)

1. [`ARCHITECTURE.md`](ARCHITECTURE.md) — the repo map (≤ 200 lines).
2. [`docs/design-docs/core-beliefs.md`](docs/design-docs/core-beliefs.md) — operating principles.
3. [`docs/design-docs/symphony-lifecycle.md`](docs/design-docs/symphony-lifecycle.md) — how an issue becomes a merged PR.
4. [`docs/index.md`](docs/index.md) — full docs map.

If you're touching the Next.js app, also read
[`nextjs-app/AGENTS.md`](nextjs-app/AGENTS.md) before writing code
(Next.js 16 has breaking changes vs. 15).

---

## Note on the Python orchestrator

The `symphony/` directory and `pyproject.toml` are **reference material only**.
The Python orchestrator is not running in production; it exists so agents and
humans can understand the intended dispatch model. Do not run, modify, or depend
on it for any operational task. All real work happens through GitHub Actions and
the Next.js app.

---

## Hard invariants (non-negotiable)

1. **No manually-written Python.** Anything under `symphony/` or
   `pyproject.toml` is read-only. To change orchestrator behaviour, file
   an issue.
2. **Every change is a PR.** No direct commits to `main`. Wait for review.
3. **Co-author every commit** with `TaQuangKhoi`:
   `Co-Authored-By: TaQuangKhoi <…>`.
4. **Layered model holds.** Per-domain order is
   `Types → Config → Repo → Providers → Service → Runtime → UI`.
   Cross-cutting concerns enter through `Providers` only.
5. **File ceiling: 200–300 lines.** Split before you exceed it.
6. **Feature-first folders.** New features live under
   `nextjs-app/src/features/<feature>/` or as a new App Router segment.
7. **Parse, don't validate.** Data crossing a boundary is parsed by Zod
   or a typed SDK.
8. **The repo is the system of record.** If a decision isn't in `docs/`
   or in code, it doesn't exist.
9. **Always use `caveman` and `atomic-commits` skills for commits.** When
   committing changes, load the `caveman` skill for ultra-compressed messages
   and the `atomic-commits` skill to organize changes into clean, logical
   commits. Never commit without using these skills.

Want to break one? Write a design doc in `docs/design-docs/` first.

---

## How to behave inside Symphony

When Symphony spawns you, you're in an **isolated workspace** assigned to
a single GitHub issue. Full lifecycle:
[`docs/design-docs/symphony-lifecycle.md`](docs/design-docs/symphony-lifecycle.md).

### Context gathering — read the issue first

Before writing any code:

1. **Read your assigned issue** with `gh issue view <n>` — full body,
   acceptance criteria, comments.
2. **Read related issues** referenced in comments, "Depends on" / "Blocks"
   links, or sharing labels/milestone.
3. **Skim recently closed issues** to learn what already shipped.
4. **Check open issues in the same milestone** for parallel work.

Skipping this step risks duplication or conflict with concurrent agents.

### Workspace isolation

- Work **only** within your assigned workspace directory.
- Do not read or write files outside it.
- Other agents may run concurrently on **other** workspaces — never on yours.

### Lifecycle states

| State              | Meaning                                                 |
| ------------------ | ------------------------------------------------------- |
| `Todo`             | Queued; eligible for dispatch when blockers terminal.   |
| `In Progress`      | Actively being worked on.                               |
| `Done` / `Closed`  | Terminal — Symphony cleans up the workspace.            |
| `Cancelled` / `Duplicate` | Terminal — agent stops.                          |

Do **not** flip states by hand. Symphony and the review team manage them.

### Retry runs

If `attempt > 1`, inspect prior PR comments and workspace history before
continuing. Do not redo work that's already committed.

### Proof of work

- Open a PR linked to the issue (`Fixes #N`).
- Make CI green (or justify any expected red in the PR description).
- PR description explains **why**, not just **what**.
- Do not close the issue yourself.

---

## Where to look

| You want to…                                | Read                                                  |
| ------------------------------------------- | ----------------------------------------------------- |
| Understand the codebase shape               | [`ARCHITECTURE.md`](ARCHITECTURE.md)                  |
| Learn the operating principles              | [`docs/design-docs/core-beliefs.md`](docs/design-docs/core-beliefs.md) |
| Understand how Symphony dispatches work     | [`docs/design-docs/symphony-lifecycle.md`](docs/design-docs/symphony-lifecycle.md) |
| Write or update an execution plan           | [`docs/PLANS.md`](docs/PLANS.md)                      |
| Find an active execution plan               | [`docs/exec-plans/active/`](docs/exec-plans/active/)  |
| Check known tech debt                       | [`docs/exec-plans/tech-debt-tracker.md`](docs/exec-plans/tech-debt-tracker.md) |
| Check architectural quality of an area      | [`docs/QUALITY_SCORE.md`](docs/QUALITY_SCORE.md)      |
| Understand the product + users              | [`docs/PRODUCT_SENSE.md`](docs/PRODUCT_SENSE.md)      |
| See product feature specs                   | [`docs/product-specs/index.md`](docs/product-specs/index.md) |
| Frontend code conventions                   | [`docs/FRONTEND.md`](docs/FRONTEND.md)                |
| Visual design system                        | [`docs/DESIGN.md`](docs/DESIGN.md)                    |
| Reliability targets + retry norms           | [`docs/RELIABILITY.md`](docs/RELIABILITY.md)          |
| Secrets, token scopes, threat model         | [`docs/SECURITY.md`](docs/SECURITY.md)                |
| External library docs (in-repo)             | [`docs/references/`](docs/references/)                |
| Generated artifacts (DB schema, OpenAPI)    | [`docs/generated/`](docs/generated/)                  |
| Next.js 16 caveats                          | [`nextjs-app/AGENTS.md`](nextjs-app/AGENTS.md)        |
| Next.js installed-version docs              | `nextjs-app/node_modules/next/dist/docs/`             |
| Symphony config reference                   | `WORKFLOW.md.example`                                 |

---

## Workflow checklist (per task)

Before opening a PR, confirm:

- [ ] Read the assigned issue + 2–3 linked / related issues.
- [ ] No edits outside the workspace; no Python edits.
- [ ] No file exceeds 200–300 lines.
- [ ] Layered model respected; no `UI → Repo` shortcuts.
- [ ] Data crossing boundaries is Zod-parsed.
- [ ] Tests exist for new `service.ts` / `repo.ts` logic.
- [ ] Commits are signed `Co-Authored-By: TaQuangKhoi`.
- [ ] PR description explains **why**, links the issue with `Fixes #N`.
- [ ] CI is green (or red is explicitly justified).

---

## When something is missing

If the harness lacks something you need (a doc, a lint, a hook, a script):

1. **Don't work around it silently.** That hides the gap from the next agent.
2. Open an issue describing the missing capability.
3. If the fix fits in your current scope, include it in your PR with a
   note in the description.
4. If it changes a core belief, update
   [`docs/design-docs/core-beliefs.md`](docs/design-docs/core-beliefs.md) in
   the same PR.

The harness is a living thing. Its quality is the agent's quality.
