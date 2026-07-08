# Coding Standards

## TypeScript

- Strict mode with `noUncheckedIndexedAccess`; no `any` (use `unknown` and narrow).
- Domain types are inferred from Zod schemas (`z.infer`) or Prisma; do not hand-duplicate.
- Path alias `@/*` for all internal imports; no `../../..`.

## React

- Server Components by default; `"use client"` only on leaves that need it, always the first line.
- Components are typed function declarations; props interfaces named `XxxProps` when exported.
- One exported component per file in `features/`; small private helpers may co-locate.
- Forms: React Hook Form + `zodResolver` + the shared schema from `src/lib/validation`. Label above input, error below, `role="alert"`.

## Naming

- Files: `kebab-case.ts` for lib/server, `PascalCase.tsx` for components.
- Repositories `*.repository.ts`, services `*.service.ts`.
- Zustand stores: `useXxxStore` in `src/stores`.
- Constants: SCREAMING_SNAKE for values, PascalCase for types.

## Comments

Comment constraints the code cannot express (why a window overlaps, why a ref instead of state). Never narrate what the next line does. Every module gets a short header stating its responsibility.

## Copy rules (enforced in review)

- No em-dashes anywhere in user-visible text.
- One CTA label per intent across the whole page.
- Specs and figures must be real (cite the variant) or clearly mock.

## Git

- Conventional commits (`feat:`, `fix:`, `docs:`, `refactor:`, `perf:`, `test:`).
- PRs must pass: `typecheck`, `lint`, `test`, `build`.

## Testing expectations

- Validation schemas and pure utilities: unit tests required.
- New API routes: add the schema test plus an e2e happy path when UI exists.
- Visual/motion work: manual checklist in the PR (reduced motion, mobile collapse, keyboard).
