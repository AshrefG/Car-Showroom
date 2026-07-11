# Roadmap

Branching and environments are covered in [branching.md](branching.md) and [deployment.md](deployment.md): all work below lands on `dev` (staging) first; nothing reaches `main` (production) without a staging sign-off.

## Next up: near-term tweaks

Left over from the BMW GLB + scroll-fix pass (`feature/realistic-bmw-model-and-scroll-fixes`), ordered by priority.

**P0 - blocks a clean demo/staging sign-off**
- [ ] Model licensing decision (see Phase 0 legal note above) — the CC-BY M4 GLB is fine to develop against but needs a call before any public/client-facing staging link goes out
- [ ] Cross-browser + mobile GPU check of the new GLB: it's ~2MB and untested on lower-end/iOS Safari WebGL — confirm the `low`/`static` quality tiers still hold up with a real mesh instead of primitives

**P1 - visible polish gaps**
- [ ] The GLB path (`GltfCar` in `CarModel.tsx`) doesn't have any of `ConceptCar`'s progress-driven choreography: no door-opening at the doors scene, no headlight/taillight ignition sequence, no interior display/cabin-glow wake-up at the cockpit scene. These all still exist and work, but only for the old procedural car. Needs the GLB's actual door/light/interior mesh names identified and wired to the same `trackProgress` cues, or the corresponding scene copy stops matching what's on screen
- [ ] Livery decals on the M4 GLB are painted over by the configurator's paint material (needed so 5-paint switching works cleanly) — losing the M stripe detail; consider a decal layer that survives repaints
- [ ] Wire `npx playwright install chromium` + `npm run test:e2e` into CI (still just scaffolded, per Phase 0 quality gates) — this session's visual verification was done with a manually-launched Chromium, not the checked-in e2e suite

**P2 - nice to have**
- [ ] Re-run Lighthouse against staging with the GLB in place (Phase 0 target 95+/100/100/100) — texture/draco payload changes the perf budget
- [ ] `ConceptCar` (and its `LightSignature`/`Doors`/`Interior` helpers) is now dead code whenever `NEXT_PUBLIC_CAR_MODEL_URL`/the bundled GLB is in play; once the GLB choreography above is wired and the concept car's fallback role is no longer needed, consider deleting it rather than maintaining two car implementations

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
- [ ] **New:** the hero car is now a real BMW M4 GLB (CC-BY 4.0, unofficial Sketchfab asset, credited in `public/models/README.txt`) instead of the procedural concept car. Fine for staging/demo; before production, decide whether a CC-BY fan model is acceptable to ship publicly under the BMW name, or whether it must be replaced with a licensed/authorized model or commissioned asset. Same footer-disclosure question above gets sharper once a recognizable BMW model is on screen.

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
- ~~Real GLB hero model with paint-material mapping for the configurator~~ — done (BMW M4 GLB, see Phase 0 legal note on model licensing)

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
