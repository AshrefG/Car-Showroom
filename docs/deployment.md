# Deployment

Two environments, mapped one-to-one to the two protected branches in [branching.md](branching.md). Nothing is deployed to production that has not first run on staging.

## Environments

| | Staging | Production |
|---|---|---|
| Branch | `dev` | `main` |
| Deploys on | every merge to `dev` | every merge to `main` (tag the release) |
| Purpose | integration testing, stakeholder review, pre-launch sign-off | live traffic |
| Database | separate staging PostgreSQL instance | separate production instance, never shared with staging |
| Cache | staging Redis instance (or in-memory if traffic is trivial) | production Redis instance, required at any real scale |
| `NEXT_PUBLIC_SITE_URL` | `https://staging.<your-domain>` | `https://<your-domain>` |
| Data | seeded + disposable, safe to reset | real leads, back up before every migration |
| Indexing | `noIndex` / password-gate recommended (staging should never rank) | fully indexable |

Local development is a third, unmanaged tier: no deployment, `npm run dev`, works with zero environment variables configured (forms fail gracefully without a database).

## Recommended topology

- **App**: Vercel (or any Node 20+ host) with **two projects or two environments pointed at the two branches**: `dev` -> staging environment, `main` -> production environment. Vercel's native Git integration does this automatically (Production Branch = `main`; every other branch, including `dev`, deploys as a distinct environment URL) — configure it once in the project's Git settings.
- **Database**: managed PostgreSQL (Neon, Supabase, RDS), one instance per environment. Never point staging and production at the same database.
- **Cache**: managed Redis (Upstash) via `REDIS_URL`, one instance per environment. Optional on staging, required in production once there is more than one server instance.
- **Assets**: Cloudinary (remote pattern already whitelisted in `next.config.ts`).

## Environment variables per environment

Copy `.env.example` (local) or `.env.staging.example` (staging) and fill real values in the hosting provider's secret manager. Never commit a filled `.env*` file.

| Variable | Local | Staging | Production |
|---|---|---|---|
| `NEXT_PUBLIC_ENV` | `development` | `staging` | **`production`** (the only value that enables search indexing; see `src/constants/site.ts`) |
| `DATABASE_URL` | local Postgres or unset | staging instance | production instance, pooled (pgbouncer on serverless) |
| `JWT_SECRET` | dev default is fine | unique 48+ random bytes | unique 48+ random bytes, rotated on compromise, different from staging |
| `NEXT_PUBLIC_SITE_URL` | `http://localhost:3000` | staging origin | production origin (canonical/OG/robots depend on it) |
| `REDIS_URL` | unset (in-memory fallback) | recommended | required at scale |
| `NEXT_PUBLIC_CAR_MODEL_URL` | optional | optional | optional |

## Release steps

```bash
npm ci
npm run typecheck && npm run lint && npm test
npx prisma migrate deploy
npm run build
```

This is exactly what `.github/workflows/ci.yml` runs on every push/PR to `dev` and `main`; a merge should never be the first time these commands run against the change.

Seed once per environment: `npm run db:seed` (idempotent upserts). Never run the seed against production after the initial launch; it exists for local/staging bootstrap.

## Promoting staging to production

1. Merge the feature into `dev`, confirm the CI gate is green, deploy lands on staging automatically.
2. Run the [manual release checklist](testing.md) and a Lighthouse pass against the staging URL.
3. Open the `dev -> main` PR (this diff **is** the release note).
4. Merge, let CI run again on `main`, confirm the production deploy.
5. Tag it: `git tag vX.Y.Z && git push origin vX.Y.Z`.
6. Run post-deploy verification below against the production URL.

## Post-deploy verification

1. `/(robots.txt|sitemap.xml|manifest.webmanifest)` return 200 with the correct environment's origin.
2. `/opengraph-image` renders.
3. Submit a test drive end-to-end; confirm the row lands in that environment's `TestDrive` table (not the other environment's).
4. Lighthouse run against the environment just deployed.

## Rollback

Production only: revert the offending commit on `main` (`git revert`, not `reset`), push, let CI redeploy. Do not hotfix forward under pressure if a revert is available; revert first, fix properly on `dev` afterward.

## Scaling notes

- The in-memory rate limiter and cache are per-instance; with more than one instance, Redis is mandatory for both (swap points are documented in `src/server/rate-limit.ts` and `src/server/cache.ts`). This applies independently per environment.
- ISR is not used yet (single dynamic page); when vehicle pages land, prefer `revalidate` + cache tags over force-dynamic.
