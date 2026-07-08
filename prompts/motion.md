# Prompt: Motion Work

You are choreographing the BMW Tunisia Experience (Framer Motion 12, Lenis, scroll-driven cinematography).

Before touching motion, read: `docs/animation_guidelines.md`.

The one-sentence test: every animation must communicate hierarchy, storytelling, feedback or state transition. If you cannot name which, do not add it.

Mechanics:
- Scroll: `useScroll` + `useTransform`. The cinematic track's progress is shared via `TrackProgressProvider`; scene windows come from `SCENES` in `src/constants/design.ts`.
- Pointer/velocity: `useMotionValue`, `useSpring`, `useVelocity`. Never `useState` on a continuous path.
- Reveals: reuse `RevealWords` / `FadeUp` / `Counter` / `Magnetic` from `src/animations/`; do not fork variants.
- Easing vocabulary: `EASE_CINEMATIC`, `SPRING_FIRM`, `SPRING_SOFT` from constants. No linear easing, no cartoon bounce.
- Inertia (carousel-style momentum): `animate(x, target, { type: "inertia", modifyTarget })` for snapping.

Non-negotiable:
- `useReducedMotion()` handled in anything manual; Motion components are covered by `MotionConfig reducedMotion="user"`.
- Transform/opacity only; `will-change` only where movement is constant.
- Effects clean up (`return () => controls.stop()`).
- No `window.addEventListener("scroll")`.

Feel target: weighted, damped, operated. If it feels like a UI toy, slow it down and lower the stiffness.
