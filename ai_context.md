# AI Context

Decisions and their reasons, so future sessions extend instead of re-deciding.

## Why the experience is built this way

- **Sticky track + one canvas** (not per-section canvases): a single camera flying through one scene is what makes it feel like a film; multiple canvases would cost contexts and break continuity.
- **Scroll progress as a mutable ref**: the camera, car, fog and overlays all consume the same number at 60fps. React state there would re-render the tree every frame.
- **Procedural concept car** instead of a GLB: ships instantly with zero assets and no licensing questions; a real GLB drops in via `NEXT_PUBLIC_CAR_MODEL_URL`. The copy embraces the stylization ("concept silhouette") rather than pretending photorealism.
- **Lightformer environment** instead of HDRI: no network fetch, no 2MB asset, still gives paint reflections.
- **Framer Motion, no GSAP**: the brief allowed GSAP "only if absolutely necessary". The manual camera rig + Motion's useScroll/inertia covered everything; one animation system means no frame-loop fights.
- **Carousel uses manual pointer physics** (not Motion's `drag` prop) because the infinite wrap needs an unbounded raw value with a wrapped render transform; `drag` fights that.

## Why the backend is built this way

- **Repository/service split even at this size**: the brief demands CMS growth; the layers are cheap now and load-bearing later.
- **Sessions table + JWT** (hybrid): stateless verification at the edge, server-side revocation for the future admin panel.
- **In-memory cache/rate-limit fallbacks**: local dev works with zero infra; Redis activates via env var. Swap points are marked in code.
- **`src/constants/vehicles.ts` mirrors the seed**: the page renders the full range with no DB, which keeps the cinematic experience deployable as a pure static demo.

## Taste decisions (do not regress)

- Dark locked, single BMW-blue accent, Archivo + IBM Plex Mono.
- Copy is short, concrete, no marketing filler verbs, no em-dashes, real specs (M440i xDrive Coupe for the performance scene).
- Scenes are left/right/bottom-composed on purpose (anti-centered-hero bias); do not center everything.
- No scroll cues, no section numbers, no decorative dots, no fake screenshots.

## Known gaps (honest list)

- Dealership contact details in `src/constants/site.ts` are plausible placeholders marked TODO; verify before production.
- Range cards are typographic; campaign photography slots documented in README.
- GLB paint mapping (configurator recoloring a loaded GLB) is not implemented; only the procedural car recolors.
- Playwright browsers not installed by default; e2e is scaffolded, not CI-wired.
