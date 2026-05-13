# FRONTEND

> Code-level conventions for `nextjs-app/`.
> **Status:** active. Last verified 2026-05-13.

---

## Stack snapshot

| Layer        | Version                  |
| ------------ | ------------------------ |
| Next.js      | 16.2.6 (App Router)      |
| React        | 19.2.4                   |
| TypeScript   | strict mode              |
| Tailwind     | v4                       |
| Test runner  | Vitest 4                 |
| Lint         | ESLint + project rules   |

> **Read [`nextjs-app/AGENTS.md`](../nextjs-app/AGENTS.md) before writing
> Next.js code.** Next 16 has breaking changes vs. 15. Consult
> `node_modules/next/dist/docs/` for the exact local API.

---

## Folder convention (feature-first)

```
nextjs-app/src/
├── app/                      # Next App Router routes only
│   ├── concepts/
│   ├── sessions/
│   ├── presentation/
│   └── api/
├── features/                 # Feature folders (preferred for new work)
│   └── <feature>/
│       ├── components/
│       ├── hooks/
│       ├── services/
│       ├── types.ts
│       └── index.ts
├── components/               # Cross-feature shared components
│   ├── ui/                   # Primitives (buttons, dialogs, …)
│   ├── marp-deck.tsx
│   └── reveal-deck.tsx
├── content/                  # Static content (slides/, etc.)
├── lib/                      # Generic utilities (course.ts, marp.ts, utils.ts)
└── test/                     # Vitest setup + shared mocks
```

When in doubt: **put it in a feature folder.** Promoting to `components/`
or `lib/` requires evidence of a second consumer.

---

## Layered model (per feature)

Same model as `ARCHITECTURE.md`:

```
Types → Config → Repo → Providers → Service → Runtime → UI
```

Within a feature, the file layout mirrors layers:

| File                  | Layer       |
| --------------------- | ----------- |
| `types.ts`            | Types       |
| `config.ts`           | Config      |
| `repo.ts`             | Repo        |
| `providers/*.ts`      | Providers   |
| `service.ts`          | Service     |
| `runtime.ts`          | Runtime     |
| `components/*.tsx`    | UI          |

Split aggressively when any file exceeds 200–300 lines.

---

## Server vs. client components

- **Default to server components.** Only mark `'use client'` when you need
  hooks, browser APIs, or event handlers.
- Server components may import from any layer.
- Client components may import from `Types`, `Config`, `Service` (only the
  pure parts), and other client components.
- **Client components must not import `Repo` directly** — go through a
  server action or an API route.

---

## Data flow

- Server-side data loading goes through a feature's `service.ts`, which
  calls `repo.ts`.
- Mutations: server actions (preferred) or `app/api/*` route handlers.
- Anything crossing a network boundary is **parsed with Zod** at entry.
- Errors propagate as typed results (`Result<T, E>` or discriminated
  unions); avoid throwing across layers.

---

## Styling

See [`DESIGN.md`](DESIGN.md). Quick rules:

- Tailwind utility classes for everything.
- Use design tokens; do not hand-roll hex codes.
- `@base-ui/react` for headless behaviour (dialogs, menus, etc.).

---

## Testing

- Vitest 4 with the setup in `nextjs-app/src/test/`.
- Each feature's `service.ts` and `repo.ts` should have unit tests.
- UI tests are integration-style (render + interact); avoid snapshot-only tests.
- A failing test is **not negotiable**; do not skip to merge.

---

## Forbidden patterns

- `any` outside of generated code.
- Direct `process.env.X` access in components — go through `config.ts`.
- Mixing two icon libraries.
- New CSS-in-JS runtime libs (no Emotion, styled-components, etc.).
- Editing files under `node_modules/` (use it for read-only docs lookup).
- Layer skipping (UI → Repo without going through Service).

---

## See also

- [`../ARCHITECTURE.md`](../ARCHITECTURE.md)
- [`DESIGN.md`](DESIGN.md)
- [`../nextjs-app/AGENTS.md`](../nextjs-app/AGENTS.md)
- [`QUALITY_SCORE.md`](QUALITY_SCORE.md)
