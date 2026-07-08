# Architecture

## Request pipeline (non-negotiable)

Every mutation flows through the same layers:

```
Frontend (React Hook Form + Zod)
  -> API route (src/app/api/*)          parsing + rate limit
  -> withValidation (src/server/http)   Zod, single error shape
  -> auth (src/server/auth)             when the route requires it
  -> service (src/server/services)      business logic, caching
  -> repository (src/server/repositories) the ONLY Prisma access
  -> PostgreSQL
```

The frontend never imports Prisma, `src/server/**`, or `src/lib/env.ts`. Repositories never shape HTTP responses. Services never read cookies.

## Layer responsibilities

| Layer | Owns | Never does |
|---|---|---|
| `app/api` routes | HTTP verbs, rate limiting, wiring | business logic, DB calls |
| `server/http.ts` | validation wrapper, error shape | domain rules |
| `server/services` | business rules, cache policy, analytics | HTTP, cookies |
| `server/repositories` | Prisma queries | validation, HTTP |
| `server/auth` | JWT, sessions, RBAC | domain logic |
| `lib/validation` | Zod schemas shared client + server | side effects |

## Frontend architecture

- **Server Components by default.** Interactivity is isolated in client leaves (`"use client"` at the top of every animated component).
- **Continuous values never touch React state.** Scroll progress lives in a mutable ref (`trackProgress`) read by `useFrame`; pointer physics live in Motion values. Zustand holds only discrete state (paint, quality tier, selected vehicle).
- **One WebGL canvas** behind a sticky viewport; DOM overlays and the 3D camera consume the same progress value, which is what keeps typography and picture in sync.

## State topology

```
trackProgress (mutable ref)   60fps consumers: CameraRig, CarModel, Stage, SpeedLines
scrollYProgress (MotionValue) DOM overlays via useTransform
useExperienceStore (zustand)  paint, quality tier, canvasActive, selectedVehicle
TanStack Query                server data + mutations
```

## Dependency rules

- `constants/` and `lib/utils.ts` are dependency-free leaves; anything may import them.
- `three/` may import `stores/`, `constants/`, `lib/utils`; never `features/`.
- `features/` may import everything client-side; never `server/`.
- `server/` may import `lib/`; never anything with `"use client"`.

## Future admin CMS

The schema (Users, Roles, Sessions, AuditLog, CmsPage, Media, SeoMetadata, Settings) and the auth stack (JWT + httpOnly cookie + middleware guard on `/admin`) are ready. Add `src/app/admin` routes; RBAC checks via `requireRole(session, "ADMIN")`.
