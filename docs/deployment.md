# Deployment

## Recommended topology

- **App**: Vercel (or any Node 20+ host). `npm run build` / `npm start`.
- **Database**: managed PostgreSQL (Neon, Supabase, RDS).
- **Cache**: managed Redis (Upstash) via `REDIS_URL`; optional but required for multi-instance rate limiting and cache coherence.
- **Assets**: Cloudinary (remote pattern already whitelisted in `next.config.ts`).

## Environment checklist (production)

| Variable | Requirement |
|---|---|
| `DATABASE_URL` | pooled connection string (pgbouncer on serverless) |
| `JWT_SECRET` | 48+ random bytes, rotated on compromise |
| `NEXT_PUBLIC_SITE_URL` | the real origin (canonical/OG/robots depend on it) |
| `REDIS_URL` | set in any multi-instance deployment |
| `NEXT_PUBLIC_CAR_MODEL_URL` | optional GLB path/URL |

## Release steps

```bash
npm ci
npm run typecheck && npm run lint && npm test
npx prisma migrate deploy
npm run build
```

Seed once per environment: `npm run db:seed` (idempotent upserts).

## Post-deploy verification

1. `/(robots.txt|sitemap.xml|manifest.webmanifest)` return 200 with the production origin.
2. `/opengraph-image` renders.
3. Submit a test drive end-to-end; confirm the row in `TestDrive`.
4. Lighthouse run against production.

## Scaling notes

- The in-memory rate limiter and cache are per-instance; with more than one instance, Redis is mandatory for both (swap points are documented in `src/server/rate-limit.ts` and `src/server/cache.ts`).
- ISR is not used yet (single dynamic page); when vehicle pages land, prefer `revalidate` + cache tags over force-dynamic.
