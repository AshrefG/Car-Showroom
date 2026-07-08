# Roadmap

Branching and environments are covered in [branching.md](branching.md) and [deployment.md](deployment.md): all work below lands on `dev` (staging) first; nothing reaches `main` (production) without a staging sign-off.

## Phase 0: Path to first production launch

Everything in this phase blocks going live; it does not block continuing to build features on `dev`/staging in parallel.

### Infrastructure
- [ ] Provision a staging PostgreSQL instance; point `dev`'s deployment at it
- [ ] Provision a production PostgreSQL instance, isolated from staging
- [ ] Provision Redis for both environments (required in production before multi-instance scale)
- [ ] Configure the host (Vercel or equivalent) so `dev` deploys to a staging URL and `main` deploys to production, per `docs/deployment.md`
- [ ] Set `NEXT_PUBLIC_ENV`, `DATABASE_URL`, `JWT_SECRET`, `REDIS_URL`, `NEXT_PUBLIC_SITE_URL` per environment in the host's secret manager (never in git)
- [ ] Point a real domain at production; a subdomain (e.g. `staging.`) at staging
- [ ] Apply the branch protection rules documented in `branching.md` to `main` and `dev`

### Content and legal (needs stakeholder input, not just engineering)
- [ ] Confirm `DEALERSHIP` details in `src/constants/site.ts` against the real importer (currently marked `TODO: verify`)
- [ ] Decide, with whoever owns the BMW relationship, whether this ships under the "independent concept" disclosure currently in the footer, or under an authorized BMW/importer branding agreement. This changes real legal copy and should not be decided unilaterally by whoever is coding.
- [ ] Confirm real pricing (TND) before enabling any price display; the schema supports `priceFrom` but no UI shows it yet
- [ ] Decide: ship the procedural concept car for launch, or hold for a licensed GLB model (Phase 1 either way, but affects the launch date)

### Quality gates
- [ ] `npx playwright install chromium` and wire `npm run test:e2e` into CI (currently scaffolded but not run automatically)
- [ ] Run the manual release checklist in `docs/testing.md` against staging
- [ ] Lighthouse pass against staging (target: 95+/100/100/100, see `docs/performance.md`)
- [ ] Cross-browser check, especially iOS Safari WebGL behavior and the reduced-motion static fallback
- [ ] Load-test the lead endpoints (`/api/test-drive`, `/api/contact`) at expected campaign traffic; confirm the rate limiter and Redis hold

### Operational readiness
- [ ] Error monitoring (Sentry or equivalent) wired into both environments
- [ ] Uptime monitoring on the production URL
- [ ] Database backup policy for production (point-in-time recovery at minimum)
- [ ] A named owner for the lead inbox until the admin CMS (Phase 2) exists (currently, leads land only in the database; someone needs a way to read them, e.g. `npm run db:studio` against production read-replica or an interim script)

## Phase 1: Content depth

- Vehicle detail pages (`/models/[slug]`): per-model cinematic mini-journey, gallery, full specs; `SeoMetadata` and sitemap expansion (schema already supports it)
- Campaign photography into the range cards (`Media` model + Cloudinary)
- Real GLB hero model with paint-material mapping for the configurator

## Phase 2: Admin CMS

- `/admin` screens: lead inbox (status workflow), vehicle CRUD, media library, SEO editor, settings
- Audit log on every mutation (table exists)
- Role management UI on top of the seeded RBAC

## Phase 3: Localization & reach

- fr-TN as primary locale (copy is centralized in constants/components); ar-TN evaluation
- Email notifications (lead confirmations, dealer alerts)
- WhatsApp handoff for test-drive confirmation (dominant channel in the market)

## Phase 4: Experience deepening

- Sound design: ambient studio tone, ignition cue, per-scene transitions (toggle in nav, muted default, respects reduced motion)
- Full configurator: wheels, interiors, saved builds (`Configuration.ownerKey` ready)
- Model comparison mode
- WebGPU renderer flag once ecosystem support stabilizes

## Phase 5: Growth

- Analytics dashboard over `AnalyticsEvent` (scene drop-off, CTA conversion)
- A/B testing of scene copy via `Setting`
- Trade-in valuation flow
- Service booking vertical

## Engineering debt to watch

- Replace in-memory rate limit/cache with Redis before multi-instance scale
- Add CSP header once asset origins are final
- Consider `frameloop="demand"` + manual invalidation if battery complaints appear on laptops
