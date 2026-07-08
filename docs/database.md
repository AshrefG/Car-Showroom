# Database

PostgreSQL via Prisma. Schema: `prisma/schema.prisma`. Seed: `prisma/seed.ts`.

## Domains

| Domain | Models |
|---|---|
| Catalog | `Category`, `Vehicle`, `Configuration`, `Media` |
| Leads | `TestDrive`, `ContactRequest`, `NewsletterSubscriber` (shared `LeadStatus` enum) |
| Identity | `User`, `Role`, `Session`, `AuditLog` |
| Content/CMS | `CmsPage`, `SeoMetadata`, `Setting`, `Dealership` |
| Analytics | `AnalyticsEvent` |

## Conventions

- IDs are cuid strings.
- `slug` columns are unique and stable (SEO contract).
- Money is integer TND (`priceFrom`); no floats for currency.
- JSON columns (`CmsPage.blocks`, `Dealership.hours`, `AuditLog.payload`) carry shapes documented at the call site.
- Every table is accessed only via `src/server/repositories/*`.

## Workflows

```bash
npm run db:generate    # prisma client (runs automatically after install)
npm run db:push        # dev: sync schema without migration files
npm run db:migrate     # create a migration (use for anything shared)
npm run db:seed        # categories, range, roles, dealership
npm run db:studio      # inspect data
```

## Indexing decisions

- Lead tables index `(status, createdAt)`: the admin inbox query.
- `Vehicle` indexes `(categoryId, isPublished)`: the public range query.
- `Session.expiresAt` indexed for cleanup jobs.
- `AnalyticsEvent (name, createdAt)`: time-series reads.

## Seed data

The seed mirrors `src/constants/vehicles.ts` (which also serves as the client-side fallback when the DB is absent), so the experience is identical with or without a provisioned database.
