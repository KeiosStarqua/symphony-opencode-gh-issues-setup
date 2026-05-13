# DESIGN

> Visual + interaction design system for `nextjs-app/`.
> **Status:** seed. Update as the design system stabilises.

---

## Purpose

This doc is the **single source of truth for visual design** in the Next.js
app. Components, slide decks, and route handlers should refer to it instead
of inventing new tokens.

The design system is deliberately small. Tailwind v4 + a tiny set of tokens
beats a sprawling component library the agent can't reason about.

---

## Stack

| Concern             | Choice                              | Why                                  |
| ------------------- | ----------------------------------- | ------------------------------------ |
| CSS engine          | Tailwind v4                         | Agent-legible, no runtime CSS-in-JS  |
| Component primitives | `@base-ui/react`                   | Headless, accessible, typed          |
| Icons               | Inline SVG or single icon set       | Avoid mixing icon libraries          |
| Slide decks         | `@marp-team/marp-core` + reveal.js  | Markdown-first, agent-authorable     |
| Markdown rendering  | `react-markdown`                    | Stable, well-documented              |

---

## Design tokens

Tokens live in Tailwind config. Do **not** hand-roll hex codes in components.

| Token group  | Example                         | Where defined         |
| ------------ | ------------------------------- | --------------------- |
| Colors       | `bg-surface`, `text-primary`    | `tailwind.config.*`   |
| Spacing      | Tailwind scale (`p-2`, `gap-4`) | Tailwind default      |
| Typography   | `text-body`, `text-display`     | Tailwind config       |
| Radius       | `rounded-md`, `rounded-2xl`     | Tailwind default      |
| Shadow       | `shadow-sm`, `shadow-card`      | Tailwind config       |

If you need a new token, add it to the config in the same PR as the
component that uses it. **Never** ship one-off `style={{ color: '#…'} }`.

---

## Component conventions

- Components live in `nextjs-app/src/components/` or
  `nextjs-app/src/features/<feature>/components/`.
- One component per file. File name = component name (PascalCase).
- Props are typed with explicit `type Props = { … }` above the component.
- Server components by default; mark `'use client'` only when needed
  (state, effects, browser-only APIs).
- Headless behaviour comes from `@base-ui/react`; styling is Tailwind.

## Slide-deck conventions

- Slide content lives in `nextjs-app/src/content/slides/*.md`.
- Marp front-matter (`marp: true`) is required.
- Image assets sit alongside the markdown.
- The `marp-deck.tsx` and `reveal-deck.tsx` components are the only
  approved renderers; do not introduce a third.

---

## Open questions

> Leave these for the next design pass.

- Dark mode strategy: token swap vs. `prefers-color-scheme` + duplicate tokens?
- Print-mode styles for the course-book pages?
- Motion language (durations, easings) — not yet codified.

---

## See also

- [`FRONTEND.md`](FRONTEND.md) — code-level conventions
- [`nextjs-app/AGENTS.md`](../nextjs-app/AGENTS.md) — Next.js 16 caveats
- [`product-specs/index.md`](product-specs/index.md) — what we're designing for
