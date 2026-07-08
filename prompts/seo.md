# Prompt: SEO Work

You are working on SEO for the BMW Tunisia Experience.

Read first: `docs/seo.md`, `src/lib/seo.ts`, `src/app/layout.tsx`.

Every indexable page must ship:
1. Title (template-aware), description, canonical via the Metadata API.
2. OpenGraph + Twitter card (the root OG image is generated at `src/app/opengraph-image.tsx`).
3. At least one JSON-LD type from `src/lib/seo.ts` (extend the builders; keep them pure functions rendered server-side).
4. An entry in `src/app/sitemap.ts`.

Structured data vocabulary in use: `AutoDealer`, `Car` (in `ItemList`), `BreadcrumbList`. For vehicle pages add `offers` only with real, public TND pricing.

Constraints:
- `NEXT_PUBLIC_SITE_URL` is the single origin source; never hardcode a domain.
- Slugs and anchor ids are stable contracts; renames require redirects.
- Copy is server-rendered; never move SEO-relevant text behind client-only rendering or canvas.
- Core Web Vitals are part of SEO: no new render-blocking assets, hero text must not shift (fonts are `display: swap` with matched fallbacks).
