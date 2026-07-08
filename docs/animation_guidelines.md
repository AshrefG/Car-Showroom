# Animation Guidelines

## Philosophy

Never animate for decoration. Every motion must communicate one of: **hierarchy, storytelling, feedback, state transition**. If you cannot say which in one sentence, delete the animation.

Motion here expresses the brand: power (weighted springs), precision (damped, never bouncy-cartoon), speed (velocity-reactive), confidence (slow, few, large moves).

## Vocabulary

| Constant | Value | Use |
|---|---|---|
| `EASE_CINEMATIC` | cubic-bezier(0.16, 1, 0.3, 1) | reveals, fades |
| `SPRING_FIRM` | stiffness 260, damping 28 | UI feedback |
| `SPRING_SOFT` | stiffness 120, damping 22 | large elements |
| Camera damping | `THREE.MathUtils.damp`, lambda 4.5 | all lens moves |

Primitives: `RevealWords` (headline word masks), `FadeUp` (everything else), `Counter` (telemetry), `Magnetic` (CTA physics). Reuse them; do not invent one-off variants.

## Hard rules

1. **No `window.addEventListener("scroll")`. Ever.** Use `useScroll` + `useTransform`, or `useFrame` reading `trackProgress`.
2. **No continuous values in React state.** Motion values and mutable refs only. `useState` on a pointer/scroll path is a rejected PR.
3. **Transform and opacity only** in the DOM. Never animate top/left/width/height.
4. **Reduced motion is mandatory.** `MotionConfig reducedMotion="user"` covers Motion; anything manual (Lenis, canvas, counters, carousel physics) must check `useReducedMotion()` or the media query and degrade to static/instant.
5. **`will-change` sparingly**: only on the carousel track and word-reveal spans.
6. **Cleanup**: every `useEffect` animation returns a stop/destroy function.

## The cinematic track

- Scene windows live in `SCENES` (`src/constants/design.ts`); they overlap so scenes cross-fade, never cut.
- DOM overlays derive opacity/drift from the shared scroll MotionValue; the camera derives its pose from the same number. Change a window in one place only.
- Camera keyframes live in `src/three/CameraRig.tsx`. Author position + lookAt pairs; per-segment easing plus damping is what makes it feel operated rather than scrubbed.
- Car choreography (doors, lights, wheels, turntable) reads `trackProgress` with `mapRange` windows; keep those windows inside the owning scene's range.

## Adding a scene

1. Add its window to `SCENES` (overlap neighbors by ~0.02).
2. Add camera keyframes covering the window.
3. Add an overlay component in `scenes.tsx` using `SceneOverlay`.
4. If the car itself reacts, drive it from `trackProgress` in the relevant three component.
5. Verify with reduced motion on: the story must still read.
