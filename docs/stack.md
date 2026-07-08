# Stack

## Frontend

| Tool | Role | Notes |
|---|---|---|
| Next.js 15 (App Router) | framework | Server Components default |
| React 19 | UI | |
| TypeScript (strict) | types | `noUncheckedIndexedAccess` on |
| Tailwind CSS v4 | styling | tokens via `@theme` in `globals.css` |
| shadcn/ui pattern | UI kit | hand-tuned components in `src/components/ui`, cva variants |
| Framer Motion 12 | DOM animation | scroll-linked transforms, springs, inertia |
| three.js + React Three Fiber 9 + drei 10 | 3D | one canvas, procedural car |
| @react-three/postprocessing | post FX | bloom, DOF, vignette |
| Lenis | smooth scroll | disabled under reduced motion |
| Zustand | discrete client state | paint, quality, selection |
| TanStack Query 5 + Axios | server state | mutations for all forms |
| React Hook Form + Zod | forms | same schema client and server |
| Lucide | icons | stroke 1.8 to 2, one family |

## Backend

| Tool | Role |
|---|---|
| Next.js API routes | HTTP surface |
| Zod | validation at the boundary |
| Prisma 6 + PostgreSQL | persistence |
| jose | JWT (edge-compatible) |
| bcryptjs | password hashing |
| ioredis (optional) | cache; in-memory fallback |

## Testing / quality

Vitest (unit), Playwright (e2e), ESLint 9 flat config with `next/core-web-vitals`.

## Deliberate exclusions

- **GSAP**: not needed; Framer Motion + the manual camera rig cover every scroll behavior here. Revisit only for complex timeline choreography.
- **HDRI/GLB assets**: procedural stage keeps the repo light and the first load fast; GLB swap is supported via env var.
- **CSS-in-JS**: Tailwind v4 tokens carry the design system.
