# RELIABILITY

> SLOs, error budgets, retry/backoff norms.
> **Status:** seed. Tune as production data arrives.

---

## SLOs

| Surface                  | SLO                                          | Window  |
| ------------------------ | -------------------------------------------- | ------- |
| `nextjs-app` route load  | p95 TTFB < 500 ms                            | 7-day   |
| `nextjs-app` route load  | p95 LCP   < 1.5 s                            | 7-day   |
| Slide-deck render        | First slide visible < 1 s                    | 7-day   |
| Symphony poll loop       | Every poll completes within `interval_ms`    | 24-hour |
| Agent dispatch latency   | < 60 s from `Todo` → `In Progress`           | 24-hour |
| Agent run success rate   | ≥ 70% first-attempt PR opened                | 7-day   |

> These are targets, not promises. Track them; tune them; don't lie about them.

---

## Error budget policy

When an SLO is missed for more than half a window:

1. **Stop new feature work** in that surface.
2. Open a `docs/exec-plans/active/` plan tagged `reliability`.
3. The plan owner is whoever last shipped to the surface; if multiple,
   the human who triages.
4. Resume features only when the SLO recovers for one full window.

---

## Retry + backoff norms

For any external call from `nextjs-app` or `symphony/`:

| Failure type                   | Action                                |
| ------------------------------ | ------------------------------------- |
| Transient network / 5xx        | Retry with exponential backoff (3 attempts) |
| 4xx (client error)             | Do not retry; surface the error.      |
| Auth failure                   | Do not retry; require human triage.   |
| Rate limit (429 / API quota)   | Honour `Retry-After`; back off.       |

For Symphony agent runs:

- Backoff is **exponential**, capped at `agent.max_retry_backoff_ms`
  (default 5 minutes).
- Each retry receives `attempt` in the prompt; agents must inspect prior
  attempt artifacts before redoing work.

---

## CI flake policy

Per [`design-docs/core-beliefs.md`](design-docs/core-beliefs.md) §7:
**flakes get a re-run, not a hostage situation.**

- A first re-run is automatic.
- A second flake on the same job opens a tech-debt entry.
- A third flake escalates to a `reliability` exec-plan.

Do **not** disable the test. Skipping > flake hunting is forbidden.

---

## Observability requirements

Every new feature ships with:

- Structured logs at the service-layer entry points (`service.ts`).
- A counter or histogram for any external call.
- An error path that surfaces a typed error to the UI (no silent failures).

If you can't measure it, you can't keep it reliable.

---

## See also

- [`design-docs/symphony-lifecycle.md`](design-docs/symphony-lifecycle.md)
- [`SECURITY.md`](SECURITY.md)
- [`QUALITY_SCORE.md`](QUALITY_SCORE.md)
