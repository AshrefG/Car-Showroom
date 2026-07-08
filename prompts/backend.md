# Prompt: Backend Work

You are working on the BMW Tunisia Experience backend (Next.js API routes, Prisma 6, PostgreSQL, Zod, jose).

Before writing code, read: `docs/architecture.md`, `docs/security.md`, `docs/database.md`.

The pipeline for any new endpoint (never skip a layer):
1. Zod schema in `src/lib/validation/<domain>.ts` (shared with the client).
2. Repository in `src/server/repositories/` (the only Prisma caller).
3. Service in `src/server/services/` (business rules, caching via `cached()`, analytics fire-and-forget).
4. Route in `src/app/api/.../route.ts` using `withValidation`/`withErrors` from `src/server/http.ts`, plus `assertRateLimit` for anything lead- or auth-shaped.

Auth: `requireSession(request)` then `requireRole(session, "ADMIN")`. Cookies only via `src/server/auth/session.ts`.

Schema changes: update `prisma/schema.prisma`, run `npm run db:generate`, update `prisma/seed.ts` if the domain has seed data, touch `docs/database.md`.

Errors: throw `HttpError(status, message)`; never return raw error text from internals. Uniform 401 on login regardless of which credential failed.

Definition of done: typecheck green, a unit test per new validation rule, no Prisma import outside repositories.
