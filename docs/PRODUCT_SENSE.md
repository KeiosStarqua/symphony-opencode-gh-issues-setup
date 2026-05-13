# PRODUCT_SENSE

> Product principles + user mental model for the course-book / slide-deck app.
> **Status:** seed. Update as product direction sharpens.

---

## Who this is for

The Next.js app is a **course-book and slide-deck delivery surface** —
the on-ramp learners use to read concepts, follow sessions, and present
slides during workshops.

Primary users:

| User             | Goal                                           |
| ---------------- | ---------------------------------------------- |
| Learner          | Read a concept page and absorb it quickly.     |
| Instructor       | Present slides cleanly during a live session.  |
| Course author    | Write Markdown and have it render correctly.   |
| Returning visitor | Find the session they were on last time.      |

If a feature doesn't help one of these four people, it shouldn't ship.

---

## Product principles

1. **Markdown-first.** Authors write Markdown. The system never asks them
   to learn a JSX dialect to put a heading on a slide.
2. **Fast > flashy.** First contentful paint < 1s on a cold load is the
   bar. Animations are subordinate to clarity.
3. **Keyboard-navigable.** Slide decks and concept pages must work without
   a mouse.
4. **Print-friendly course-book.** A concept page should print to a
   readable PDF without a custom stylesheet.
5. **No dead ends.** Every page has a "next" — next concept, next session,
   or back to index.

---

## Information architecture

```
Home (concept index)
├── concepts/<slug>          # individual concept pages
├── sessions/<slug>          # workshop session pages
└── presentation/<slug>      # full-screen slide deck view
```

Each session links forward to the next session and to the concepts it
covers. Each concept lists the sessions that reference it.

---

## What we're not building

- A learning management system (no progress tracking, no quizzes).
- A CMS (authors edit Markdown in Git, not a UI).
- A community surface (no comments, no profiles).

These are not "later" features — they are deliberately out of scope.
Product specs that propose them should be rejected.

---

## Quality bar for shipping

A change is **shippable** when:

- The four primary users above can still do their core job.
- No new dead end is introduced.
- Print rendering of concept pages is unchanged or improved.
- Slide decks still render in both Marp and Reveal modes.

---

## See also

- [`product-specs/index.md`](product-specs/index.md) — the live spec list
- [`DESIGN.md`](DESIGN.md) — visual language
- [`FRONTEND.md`](FRONTEND.md) — code conventions
