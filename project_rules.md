# Project Rules

Hard rules for any human or AI contributor. PRs violating these are rejected regardless of how good the rest is.

## Architecture

1. Frontend code never imports Prisma, `src/server/**`, or `src/lib/env.ts`.
2. Prisma is called only from `src/server/repositories/`.
3. Every mutating API route goes through `withValidation` with a schema from `src/lib/validation/`.
4. Lead and auth endpoints keep rate limiting.
5. Auth tokens live in httpOnly cookies only.

## Motion & rendering

6. No `window.addEventListener("scroll")`; no rAF loops writing React state.
7. Continuous values (scroll, pointer, velocity) use Motion values or mutable refs, never `useState`.
8. DOM animation: transform/opacity only.
9. Every animated feature has a reduced-motion behavior, and the `static` quality tier must keep working.
10. `"use client"` only on leaf components that need it; pages stay Server Components.

## Design

11. Dark theme only; no section may flip to a light background.
12. One accent: #1C69D4 (+#4D8FE6 hover). No second accent color, ever.
13. Radius system: buttons pill, cards 16px, inputs 12px. No other radii.
14. Z-index only from `Z` in `src/constants/design.ts`.
15. Type: Archivo display/body, IBM Plex Mono for figures only.

## Copy

16. No em-dashes in user-visible text.
17. One CTA label per intent page-wide ("Book a test drive").
18. Vehicle figures must be real for a named variant, or clearly marked mock.
19. Keep the "independent concept, not affiliated with BMW AG" disclosure in the footer.

## Process

20. `npm run build`, `typecheck`, `lint`, `test` green before merge.
21. Schema changes ship with migration + seed update + `docs/database.md` touch.
22. Slugs and anchor ids (`#range`, `#book`, `#dealership`, `#configure`) are stable API; renaming requires a redirect plan.
