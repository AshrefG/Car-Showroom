# MVP Scope

## Shipped in this codebase

- Cinematic scroll journey (7 scenes, one WebGL canvas, scroll-driven camera)
- Live paint configurator (5 real BMW paints) wired into the 3D stage
- Range carousel: infinite loop, momentum drag, velocity lean, snap, keyboard, touch
- Test-drive booking with full validation and lead persistence
- Contact form, newsletter capture, dealership information
- Quality-tier degradation down to a WebGL-free static journey
- Auth foundation (JWT + httpOnly cookies + sessions + RBAC schema) and `/admin` middleware guard
- Enterprise SEO baseline (metadata, JSON-LD, sitemap, robots, OG image)
- Prisma schema covering catalog, leads, identity, CMS, analytics
- Unit + e2e test scaffolding, 15-doc documentation set, AI context files

## Explicitly out of MVP (see roadmap)

- Admin CMS UI (schema + auth ready, no screens)
- Vehicle detail pages and full configurator (wheels, interior)
- fr-TN localization (copy centralized to make this cheap)
- Real GLB hero model and campaign photography
- Email notifications for leads
- Sound design (architecture is sound-ready; no audio assets)

## MVP acceptance criteria

- `npm run build` green; Lighthouse 95+/100/100/100 on production hardware
- Journey readable and operable with reduced motion and keyboard only
- A lead submitted from the page appears in the database with status NEW
- Experience functions with zero external asset dependencies
