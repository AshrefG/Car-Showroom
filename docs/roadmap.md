# Roadmap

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
