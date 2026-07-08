# SEO

## In place

- **Metadata API**: title template, description, canonical, keywords in `src/app/layout.tsx`.
- **OpenGraph + Twitter Cards**: text metadata plus a generated OG image (`src/app/opengraph-image.tsx`, edge ImageResponse; no static asset to maintain).
- **JSON-LD** (rendered server-side in `src/app/page.tsx`, builders in `src/lib/seo.ts`):
  - `AutoDealer` (LocalBusiness subtype) with address, geo, opening hours
  - `ItemList` of `Car` entities with engine power and top speed
  - `BreadcrumbList`
- **sitemap.xml / robots.txt / manifest** via the App Router metadata routes.
- **Semantic HTML**: one `h1`, scene headlines are `h2`, forms are labelled, nav landmarks named.
- **Crawlable without JavaScript**: all copy is server-rendered DOM; the canvas is progressive enhancement on top.

## When vehicle detail pages are added

1. `generateMetadata` per page from `SeoMetadata` (already modelled in Prisma with canonical + noIndex).
2. Extend `sitemap.ts` to enumerate published vehicles from the service layer.
3. Add per-vehicle `Car` JSON-LD with `offers` (price in TND) once pricing is public.
4. Keep slugs stable; the `Vehicle.slug` column is unique and should never be renamed without a redirect.

## Rules

- Canonical URLs come from `NEXT_PUBLIC_SITE_URL`; set it correctly per environment or OG/canonical will point at localhost.
- Every new indexable page must ship: title, description, canonical, OG, and one JSON-LD type.
- Never block `/` in robots; only `/api/` and `/admin/` are disallowed.
