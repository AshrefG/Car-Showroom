# BMW Tunisia Experience

A cinematic digital showroom: one continuous scroll journey through light, motion and precision, built with Next.js 15, React Three Fiber and Framer Motion.

> Independent concept experience. Not affiliated with or endorsed by BMW AG.

## Quick start

```bash
npm install
cp .env.example .env        # fill DATABASE_URL + JWT_SECRET for full backend
npm run db:generate
npm run dev                 # http://localhost:3000
```

The experience runs without a database; forms will return errors until PostgreSQL is configured (`npm run db:push && npm run db:seed`).

## The journey

| Scene | What happens |
|---|---|
| Ignition | The car waits in a dark studio; lights breathe on |
| Design | The camera walks around the body |
| Doors | Swan doors open; the cabin wakes |
| Cockpit | You are seated; the display comes alive |
| Performance | Real M440i figures roll up |
| Drive | The studio dissolves into speed |
| Configurator | Five real BMW paints, applied live |

Then the flow continues into the range carousel, test-drive booking and the dealership.

## Swapping in a real car model

The hero vehicle is a stylized procedural silhouette (zero heavy assets). To use a real model:

1. Drop a GLB at `public/models/bmw.glb`
2. Set `NEXT_PUBLIC_CAR_MODEL_URL="/models/bmw.glb"`

## Required visual assets (optional but recommended)

The range cards currently use typographic panels. For campaign photography, add
`public/images/vehicles/{slug}.jpg` (1600x1200) for: serie-3, serie-5, x1, x3, i4, ix1,
then wire `image` in `src/constants/vehicles.ts`.

## Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run typecheck` | TypeScript, no emit |
| `npm run lint` | ESLint |
| `npm test` | Unit tests (Vitest) |
| `npm run test:e2e` | Playwright (needs `npx playwright install`) |
| `npm run db:push` | Sync Prisma schema to DB |
| `npm run db:seed` | Seed range + roles + dealership |

## Branching and environments

`main` is production; `dev` is staging. Everything merges into `dev` first, gets verified there, then goes to `main` via PR. See [docs/branching.md](docs/branching.md) and [docs/deployment.md](docs/deployment.md).

## Documentation

Start with [docs/overview.md](docs/overview.md). Architecture, performance, SEO, security, database and design-system docs live in [docs/](docs/). The path from here to a live deployment is tracked in [docs/roadmap.md](docs/roadmap.md) (Phase 0). AI-assistant context lives in [CLAUDE.md](CLAUDE.md), [ai_context.md](ai_context.md) and [prompts/](prompts/).
