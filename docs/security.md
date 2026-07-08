# Security

## Authentication

- JWT (HS256 via `jose`), signed with `JWT_SECRET`, 7-day expiry.
- Delivered exclusively as an **httpOnly, sameSite=lax, secure (prod) cookie**; never localStorage, never readable by JS.
- Sessions are also persisted (`Session` table) so they can be revoked server-side; logout deletes the row.
- Login returns a uniform "Invalid email or password" whether the account exists or not.
- Passwords: bcrypt, 12 rounds.

## Authorization

- Role-based: `Role.permissions` string array, seeded ADMIN/EDITOR.
- `requireSession(request)` then `requireRole(session, "ADMIN")` inside services/routes.
- Edge middleware redirects unauthenticated `/admin/*` traffic before rendering.

## Input handling

- Every mutating route validates with Zod via `withValidation`; unvalidated bodies never reach services.
- Prisma parameterizes all queries (no raw SQL in the codebase).
- Rate limiting on all lead/auth endpoints (sliding window per IP). Swap the in-memory store for Redis in multi-instance deployments.

## Headers

Set globally in `next.config.ts`: `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, restrictive `Permissions-Policy`. Add a CSP once asset origins are final (three.js requires no eval; a strict CSP is feasible).

## Secrets

- `.env` is gitignored; `.env.example` documents every variable.
- `src/lib/env.ts` validates the environment at boot and must never be imported from client code.
- The dev JWT fallback secret is for local only; production must set `JWT_SECRET` (deployment checklist).

## Error hygiene

- One error shape from `server/http.ts`; internals are logged server-side, never returned to clients.
- Analytics failures never fail the primary request (fire-and-forget with catch).
