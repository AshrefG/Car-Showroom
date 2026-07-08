# Performance

## Targets

- Lighthouse: Performance 95+, A11y 100, SEO 100, Best Practices 100
- LCP < 2.5s, INP < 200ms, CLS < 0.1

## Quality tier ladder (WebGL)

Detected once on mount (`src/three/quality.ts`):

| Tier | Gets | Trigger |
|---|---|---|
| high | reflective floor, shadows, DOF + bloom, DPR 1.75, 120 particles | desktop, 8+ cores |
| medium | bloom + vignette, DPR 1.25, 60 particles | mid desktop / strong mobile |
| low | raw render, no composer, antialias on | weak devices |
| static | no WebGL at all; DOM poster journey | reduced motion or no WebGL |

## Techniques in place

- **Canvas is dynamically imported** (`ssr: false`) so three.js never blocks first paint; a lightweight gradient veil renders during streaming.
- **Render loop pauses** (`frameloop="never"`) once the track scrolls 600px out of view.
- **Zero network 3D assets by default**: procedural car, Lightformer environment (no HDRI download).
- **No React state on hot paths**: scroll and pointer values are refs/Motion values; counters write to `textContent`.
- **Transform/opacity only** in DOM animation; skew/translate on the carousel track is GPU-composited.
- **Fonts** via `next/font` (self-hosted at build, `display: swap`).
- **API caching**: vehicles are read-through cached (Redis or in-memory, 10 min TTL).
- **Route splitting** is automatic; the only heavy chunk (three.js) is isolated behind the dynamic import.

## Verifying

```bash
npm run build        # check route sizes in output
npx lighthouse http://localhost:3000 --view
```

Watch for: the three.js chunk should only appear in the lazy chunk graph; the first-load JS of `/` should stay lean.

## Known costs and choices

- `frameloop="always"` while the track is visible: scroll-driven camera + idle sparkles need continuous frames. Acceptable; it pauses out of view.
- `MeshReflectorMaterial` renders the scene twice; that is why it is high-tier only.
- Lenis adds one rAF; it is disabled entirely under reduced motion.
