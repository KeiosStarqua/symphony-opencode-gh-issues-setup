---
marp: true
theme: uncover
headingDivider: 1
paginate: true
---

# Session 8
## shadcn/ui
### Beautiful Web Without the "AI Feeling"

Week 3 · Wednesday · 120 mins

---

# Why AI UIs Look Like AI UIs

- No design system → inconsistent spacing
- Every component reinvented from scratch
- Colors hard-coded everywhere
- Breakpoints and fonts vary per component

---

# shadcn/ui Philosophy

**Copy-paste, not install.**

You own the code.
Agents can modify it directly.
No black-box node_modules.

---

# Design Tokens = Taste Invariants for UI

```css
:root {
  --primary: oklch(0.623 0.214 255);
  --radius: 0.5rem;
  --font-sans: 'Geist', sans-serif;
}
```

Agent generates a new component → tokens enforce on-brand output automatically.

---

# CA Mapping for UI

```
Types → Config → Repo → Service → Runtime → UI ← components live here
```

- UI components live in the **Interface layer only**
- They never touch Domain or Application logic
- Biome rule enforces the boundary

---

# Dark / Light Mode

Built-in with CSS variables:

```css
.dark {
  --background: oklch(0.145 0 0);
  --foreground: oklch(0.985 0 0);
}
```

Agents can theme without touching logic.

---

# Demo: components.json Config

```json
{
  "style": "default",
  "rsc": true,
  "tsx": true,
  "tailwind": {
    "cssVariables": true
  },
  "aliases": {
    "components": "@/components",
    "ui": "@/components/ui"
  }
}
```

---

# Lab: Orchestration Dashboard

Build for the Symphony project from Session 7:

- Issue list (active / terminal states)
- Agent status cards (running / completed / failed)
- Live log viewer
- PR review packet viewer

All components stay in the **Interface layer**.

---

# Design Consistency Checklist

- [ ] All colors use CSS variable tokens
- [ ] Spacing from Tailwind scale only
- [ ] No hardcoded font sizes
- [ ] Dark mode tested
- [ ] Agent-generated components pass Biome boundary check

---

# When to Customize vs Use Defaults

| Use defaults | Customize |
|-------------|-----------|
| Buttons, inputs, dialogs | Brand colour palette |
| Layout primitives | Typography scale |
| Alert / Toast patterns | Logo + icon set |

---

# Key Concepts

- **shadcn/ui Theming** — design tokens as CSS variables
- **Copy-Paste Components** — you own the code
- **Design Tokens** — taste invariants for the UI layer
- **Interface Layer in CA** — UI components live here only

---

# Deliverable

- shadcn/ui themed orchestration dashboard
- Custom design tokens (colors, radius, fonts)
- CA-compliant — all components in Interface layer
- Dark mode enabled and tested

---

# Mental Model

> *"Enforce invariants, not implementations."*

Design tokens are your UI invariants.
Agents stay on-brand automatically.

---

# Next Session

**Session 9 · Friday**
Capstone — From Issue to Deployed Product
