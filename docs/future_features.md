# Future Features (Design Notes)

Ideas validated against the experience's principles; each entry records the intent so future sessions do not re-litigate.

## Sound design (highest emotional ROI)

Muted by default, one toggle in the nav, persisted preference. Layers: room tone (studio), ignition cue at lights-on, low pass filter sweep during the drive scene, soft UI ticks on swatches. All gated by reduced-motion AND an explicit user opt-in. Assets: 4 short loops, ~200KB total budget.

## Per-model cinematic pages

The track architecture (SCENES + CameraRig keyframes) is reusable: a shorter 3-scene journey per model (reveal, cockpit, configure) with the same store. Key: extract `SCENES` per page rather than making windows dynamic.

## Full configurator

`Configuration` table already stores paint/wheels/interior + `ownerKey` for anonymous retrieval. UI: extend the configurator scene with a tabbed glass panel; 3D wheels swap is a geometry switch in `Wheel`.

## Live showroom handoff

"Talk to a human now": WhatsApp deep link with the current configuration serialized in the message. No backend needed beyond an analytics event.

## Seasonal environment themes

The `Stage` component isolates lighting; a "night drive" or "Sahara light" variant is a Lightformer + fog color swap keyed off `Setting`.

## AR preview (long horizon)

model-viewer with USDZ/GLB export once a real model exists; entry point from the configurator scene only (never interrupt the film).

## Anti-features (agreed not to build)

- Autoplaying audio
- Chatbot popups over the cinematic track
- Infinite-scroll news/blog inside the experience
- Light mode (the showroom is dark by identity)
