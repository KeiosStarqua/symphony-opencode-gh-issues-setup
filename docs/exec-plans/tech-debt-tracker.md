# Tech-debt tracker

> Append-only log of known debt. Pay daily, never in bursts.
> **Status:** seed.

---

## How to use

- **Add** a row when you spot debt you can't fix in the current PR.
- **Do not delete** rows. Mark them `resolved` with the resolving PR.
- The code-cleanup agent uses this list as a worklist.

| Severity | Meaning                                                       |
| -------- | ------------------------------------------------------------- |
| P0       | Blocks correctness or security; fix in next planning cycle.   |
| P1       | Slows agents materially; fix opportunistically within a sprint. |
| P2       | Annoyance; fix when touching nearby code.                     |

---

## Open

| ID | Severity | Area | Description | Hint | Opened |
| -- | -------- | ---- | ----------- | ---- | ------ |
| TD-001 | P2 | `nextjs-app/src/components/` | Mix of cross-feature primitives and one-off components in same folder. | Promote one-offs into feature folders under `src/features/`. | 2026-05-13 |
| TD-002 | P2 | `.github/workflows/` | Duplicate setup steps across workflows. | Extract a composite action. | 2026-05-13 |
| TD-003 | P2 | `docs/product-specs/` | Specs sparse; only index exists. | Backfill from issues as features land. | 2026-05-13 |

---

## Resolved

| ID | Resolved by PR | Date |
| -- | -------------- | ---- |

> _(empty — keep this section forever; it's the cleanup audit trail.)_

---

## See also

- [`../QUALITY_SCORE.md`](../QUALITY_SCORE.md)
- [`../design-docs/core-beliefs.md`](../design-docs/core-beliefs.md) §8
- [`../PLANS.md`](../PLANS.md)
