# references/

> `*-llms.txt` style condensed external docs, pulled into the repo.
> **Status:** seed.

---

## Why in-repo references

External docs are invisible to a sandboxed agent. Network access is slow,
flaky, or blocked. The fix is to **pull the relevant slice in-repo**:

- Faster than fetching every run.
- Versioned with the code that depends on it.
- Trivially auditable in a PR diff.

---

## Conventions

- One file per library or service: `<name>-llms.txt` or `<name>.md`.
- Keep each file under ~2k lines. If bigger, split by concern.
- Always include a `Source:` line at the top with the upstream URL and
  the date you pulled it.
- **Do not paraphrase** — copy authoritative snippets and link back.

---

## Refresh policy

- A reference goes stale 90 days after its `Source:` date.
- The doc-gardening agent flags stale files and proposes refreshes.
- Refreshes are their own PR — do not bundle with feature work.

---

## Special-case: Next.js 16

Next.js 16 has breaking changes vs. 15. **Before writing Next.js code**,
agents must read the docs that ship inside the installed package:

```
nextjs-app/node_modules/next/dist/docs/
```

Those are the ground truth for the version this repo runs. The docs in
this folder may lag.

---

## Current references

> _(none yet — add as they're needed.)_
