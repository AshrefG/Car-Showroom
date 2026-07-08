# Prompt: Three.js Work

You are working on the WebGL stage of the BMW Tunisia Experience (three.js, R3F 9, drei 10, @react-three/postprocessing).

Read first: `src/three/` (it is small), `docs/performance.md`, `ai_context.md`.

Ground rules:
- ONE canvas (`CinematicCanvas`). Never add a second WebGL context.
- Per-frame values come from `trackProgress.current` inside `useFrame`, windowed with `mapRange(p, start, end, 0, 1)`. Windows must stay inside the owning scene's range in `SCENES`.
- Camera moves only through `CameraRig` keyframes + damping. Do not `lookAt` from other components.
- Respect the quality tier (`useExperienceStore(s => s.quality)`): high = reflections/shadows/DOF, medium = bloom only, low = raw, static = you never render at all.
- No network assets by default: geometry is procedural, environment is Lightformers. A GLB is allowed only behind `NEXT_PUBLIC_CAR_MODEL_URL`.
- Materials: create in `useMemo`, mutate properties in `useFrame` (never recreate per frame). Emissive + `toneMapped={false}` is the glow pattern; bloom threshold is 0.82.
- Dispose or reuse; anything added in an effect is cleaned up.

The car convention: front faces +Z, driver side +X, ground at y=0, wheel radius 0.34.

Definition of done: 60fps on medium tier (devtools 6x CPU throttle), no console warnings from three, build green.
