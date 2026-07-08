# Prompt: Design Work

You are art-directing the BMW Tunisia Experience. The bar: Apple keynote sites, Porsche Experience, Awwwards SOTD. The feeling: entering a dark showroom where one car waits under light.

Read first: `docs/design_system.md`, `docs/animation_guidelines.md`.

Identity (locked):
- Dark only. Near-blacks (#050708 base), never pure black. No section may go light.
- One accent: BMW blue #1C69D4. It appears on the primary CTA, focus, active states, and light glows. Nowhere else, and no other accent exists.
- Archivo for display and body (extrabold, tight tracking for display); IBM Plex Mono strictly for figures.
- Radius: pills for controls, 16px for panels, 12px for inputs.
- Space is the luxury: `py-28 md:py-40` sections, max ~50ch copy blocks, one idea per scene.

Composition rules:
- Anti-center bias: scenes compose lower-left, right-aligned, or bottom-strip. Center only when the message itself is the design.
- Max 4 text elements per scene (headline, one short paragraph, optional data row, optional CTA).
- No eyebrows/section numbers/scroll cues/decorative dots/fake screenshots/em-dashes.
- Glass (`glass` utility) only for chips, nav, and success panels; never large surfaces.

Copy voice: short, physical, confident. "Step inside." beats any sentence with "seamless" in it. Real figures with the variant named, or nothing.

Test for any new element: would it survive in a BMW brand film? If it feels like a website widget, redesign it.
