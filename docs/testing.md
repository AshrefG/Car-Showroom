# Testing

## Layers

| Layer | Tool | Location | Command |
|---|---|---|---|
| Unit (schemas, utils) | Vitest | `tests/unit` | `npm test` |
| E2E (journey smoke) | Playwright | `e2e/` | `npm run test:e2e` |
| Types | tsc | everywhere | `npm run typecheck` |
| Lint | ESLint 9 | `src/` | `npm run lint` |

## Setup notes

- Playwright needs browsers once: `npx playwright install chromium`.
- E2E boots the dev server itself (see `playwright.config.ts`); no DB needed for the smoke suite because validation errors surface client-side.
- Unit tests run in a node environment; they must not import client components.

## What we test on purpose

1. **Validation schemas** are the security boundary; every rule has a negative test.
2. **Pure utils** (`mapRange`, `clamp`) drive camera and scene math; regressions there break the film silently.
3. **E2E smoke**: hero renders, booking form blocks empty submits, carousel region exists on mobile and desktop projects.

## What we deliberately do not test

- Pixel output of the WebGL canvas (non-deterministic across GPUs). The quality-tier fallback logic is kept trivial instead.
- Framer Motion internals; we test the reduced-motion contract manually (checklist below).

## Manual release checklist

- [ ] Reduced motion ON: static journey renders, forms usable, no animation
- [ ] Keyboard only: nav, carousel arrows, both forms, paint swatches reachable and operable
- [ ] Mobile (390px): nav one line, carousel drags, forms stack
- [ ] Slow GPU (devtools perf throttle): tier drops, no jank in scroll
- [ ] Lighthouse: 95+/100/100/100
