# CLAUDE.md

BMW Tunisia Experience: a cinematic digital showroom (Next.js 15 + R3F + Framer Motion). Independent concept, not affiliated with BMW AG.

## Commands

```bash
npm run dev          # dev server
npm run build        # production build (the gate; keep it green)
npm run typecheck    # tsc --noEmit
npm run lint         # eslint
npm test             # vitest unit tests
npm run db:generate  # prisma client (after schema changes)
```

No DATABASE_URL needed to develop the frontend; forms fail gracefully.

## Architecture in one breath

One page. An 800vh cinematic track (sticky viewport + one WebGL canvas + DOM scene overlays, all reading the same scroll progress) flows into the range carousel, booking, dealership, footer. Backend: route -> withValidation (Zod) -> service -> repository -> Prisma. Frontend never touches Prisma or `src/server`.

## Critical invariants (break these and the experience breaks)

1. **Continuous values never enter React state.** Scroll progress lives in `trackProgress` (mutable ref, `src/stores/experience.ts`), read by `useFrame` at 60fps. Pointer physics are Motion values. Zustand is for discrete state only.
2. **Scene timing lives in exactly one place**: `SCENES` in `src/constants/design.ts`. Camera keyframes (`src/three/CameraRig.tsx`) and car choreography windows must stay inside their scene's range.
3. **No `window.addEventListener("scroll")`** anywhere. `useScroll`/`useTransform`/`useFrame` only.
4. **Reduced motion is a first-class path**: quality tier `static` renders `StaticJourney` (no WebGL). Anything animated you add must degrade.
5. **Design locks**: dark theme only; single accent #1C69D4; radius system buttons=pill/cards=16px/inputs=12px; no em-dashes in copy; one CTA label per intent ("Book a test drive").
6. **Repositories are the only Prisma callers.** New tables get a repository + service before a route.

## Where things live

- Scene overlays/copy: `src/features/experience/scenes.tsx`
- 3D car/lights/stage: `src/three/`
- Design tokens: `src/app/globals.css` (@theme) + `src/constants/design.ts`
- Validation (shared client+server): `src/lib/validation/`
- Range data: `src/constants/vehicles.ts` (mirrors the DB seed)

## Deeper context

`ai_context.md` (decisions and their whys), `project_rules.md` (hard rules), `docs/` (15 topic docs), `prompts/` (per-discipline working prompts).
