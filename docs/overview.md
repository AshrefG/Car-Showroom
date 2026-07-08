# Overview

## What this is

A complete redesign of the BMW Tunisia web presence as a **cinematic experience**: instead of scrolling through sections, the visitor scrolls through a story. The camera flies around the car, doors open, the cockpit wakes, the studio dissolves into speed, and the journey lands on a live paint configurator, the range, and a test-drive booking.

## Design principles

1. **One continuous experience.** No visible section boundaries inside the cinematic track; scenes cross-fade as the scroll progresses.
2. **Motion is meaning.** Every animation communicates hierarchy, story, feedback or state. Nothing moves for decoration.
3. **Dark, precise, quiet.** Near-black surfaces, one accent (BMW blue #1C69D4), large Archivo display type, generous space.
4. **Performance is a feature.** Quality tiers degrade gracefully from full post-processing to a static, WebGL-free journey.
5. **Honest engineering.** Real specs for named variants, real paint names, clear concept/trademark disclosure.

## Map of the experience

```
Cinematic track (800vh, sticky viewport, one WebGL canvas)
  Ignition -> Design -> Doors -> Cockpit -> Performance -> Drive -> Configurator
Normal flow
  The Range (momentum carousel) -> Booking -> Dealership + Contact -> Footer
```

## Key modules

| Area | Path |
|---|---|
| Cinematic track | `src/features/experience/` |
| WebGL stage | `src/three/` |
| Scroll/paint/quality state | `src/stores/experience.ts` |
| Scene windows + tokens | `src/constants/design.ts` |
| Backend pipeline | `src/server/` |
| API surface | `src/app/api/` |

## Reading order for new engineers

1. This file
2. [architecture.md](architecture.md)
3. [animation_guidelines.md](animation_guidelines.md)
4. [design_system.md](design_system.md)
5. [database.md](database.md)
