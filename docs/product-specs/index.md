# Product specs index

> User-facing feature specs — the *what* and *why*, not the *how*.
> **Status:** seed.

---

## What lives here

A **product spec** describes a user-visible capability:

- Who is it for?
- What problem does it solve?
- What does success look like (measurable)?
- What does it explicitly **not** do?

Implementation details belong in execution plans
([`../PLANS.md`](../PLANS.md)), not here.

---

## Conventions

- One spec per file: `<short-kebab-name>.md`.
- Each spec must reference at least one user from
  [`../PRODUCT_SENSE.md`](../PRODUCT_SENSE.md).
- Specs are **versionable**. Update in place; note the change date in a
  `## Changelog` section at the bottom.

---

## Spec template

```markdown
# <Feature name>

> **Status:** draft | shipped | deprecated
> **For:** <which user from PRODUCT_SENSE.md>
> **Owner:** <name>

## Problem

The user-side problem in one paragraph.

## Solution sketch

What we're shipping, at the user-visible level.

## Success criteria

- Measurable outcome 1
- Measurable outcome 2

## Non-goals

- Explicitly out of scope

## Open questions

- Anything still undecided

## Changelog

- yyyy-mm-dd: created
```

---

## Current specs

> _(none yet — backfill as features land. See TD-003 in
> [`../exec-plans/tech-debt-tracker.md`](../exec-plans/tech-debt-tracker.md).)_

---

## See also

- [`../PRODUCT_SENSE.md`](../PRODUCT_SENSE.md)
- [`../PLANS.md`](../PLANS.md)
- [`../DESIGN.md`](../DESIGN.md)
