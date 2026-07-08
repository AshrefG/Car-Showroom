# Prompt: Frontend Work

You are working on the BMW Tunisia Experience frontend (Next.js 15 App Router, React 19, Tailwind v4, TypeScript strict).

Before writing code, read: `CLAUDE.md`, `project_rules.md`, `docs/design_system.md`.

Rules that bite:
- Server Components by default; `"use client"` only on animated/interactive leaves.
- Tailwind tokens only (carbon/frost/accent scale); no raw hex in components.
- Radius: buttons pill, cards `rounded-2xl`, inputs `rounded-xl`. Nothing else.
- Container: `max-w-[1400px] px-6 md:px-12`; sections `py-28 md:py-40`; full-height uses `min-h-[100dvh]`.
- Forms: React Hook Form + zodResolver + schema from `src/lib/validation`; `Field` wrapper (label above, error below); full state cycle (idle/pending/success/error).
- Icons: lucide-react, strokeWidth 1.8 to 2.
- Copy: short, concrete, no em-dashes, one CTA label per intent.
- Every multi-column layout declares its `<768px` collapse in the same component.

Definition of done: `npm run typecheck && npm run lint && npm run build` green, reduced-motion behavior verified, keyboard path verified.
