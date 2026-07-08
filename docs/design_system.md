# Design System

Theme: **locked dark**. This is a cinematic showroom; there is no light mode by design (documented exception to dual-mode defaults).

## Color

| Token | Value | Use |
|---|---|---|
| `carbon-950` | #050708 | page background |
| `carbon-900/850/800/700` | steps up | panels, inputs, hover |
| `frost` | #F2F5F7 | primary text |
| `frost-muted` | #9AA4AE | secondary text |
| `frost-dim` | #5F6A74 | captions only (not body) |
| `accent` | #1C69D4 | THE accent (BMW blue), everywhere, no substitutes |
| `accent-bright` | #4D8FE6 | hover, focus rings, links on dark |
| `danger` / `success` | #E05252 / #3DBF8A | form feedback only |

Rules: one accent on the whole page; never pure #000/#fff; glows only from the accent and only on primary CTAs and active swatches.

## Type

- **Archivo**: display and body. Display: `font-extrabold` + `display-tight` (tracking -0.03em, leading 0.95). Hero `text-5xl md:text-7xl`; scene headlines `text-4xl md:text-6xl`.
- **IBM Plex Mono**: figures, specs, telemetry chips. Never for headlines or body.
- Body: `text-base leading-relaxed text-frost-muted`, max ~50ch in scenes.

## Radius system (locked)

| Element | Radius |
|---|---|
| Buttons, chips, swatches | pill (`rounded-full`) |
| Cards, panels | 16px (`rounded-2xl`) |
| Inputs, selects, textareas | 12px (`rounded-xl`) |

## Surfaces

- `glass` utility: blur + saturate, 1px `white/8` border, inner top highlight; solid fallback under `prefers-reduced-transparency`.
- Hairlines: `white/8` (`hairline` utility). Prefer borders and space over card boxes.

## Spacing & layout

- Page container: `max-w-[1400px]` with `px-6 md:px-12`.
- Section rhythm: `py-28 md:py-40`.
- Full-height moments: `min-h-[100dvh]`, never `h-screen`.

## Z-index scale (only these)

`Z.canvas 0, Z.scene 10, Z.nav 40, Z.overlay 50, Z.toast 60` (`src/constants/design.ts`).

## Voice

Short, confident, concrete. No filler verbs (elevate, unleash, seamless). No em-dashes anywhere. One CTA label per intent: "Book a test drive" is the only booking label on the page.
