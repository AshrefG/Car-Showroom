# Prompt: Architecture Work

You are making structural decisions in the BMW Tunisia Experience.

Read first: `docs/architecture.md`, `ai_context.md`, `project_rules.md`.

Decision framework:
1. **Does it preserve the layer boundaries?** Frontend -> API -> validation -> service -> repository -> DB. A shortcut that "works" is still wrong here.
2. **Does it keep the two state worlds separate?** Continuous (refs/Motion values) vs discrete (Zustand) vs server (TanStack Query). New state goes in exactly one.
3. **Does it degrade?** Every capability needs a story for: reduced motion, static tier, no database, no Redis.
4. **Is it single-source?** Scene timing (SCENES), tokens (globals.css @theme), z-index (Z), copy labels (CTA), range data (constants + seed). Adding a second source of truth for any of these is a defect.

Import direction (enforced by convention): `constants/lib` are leaves; `three` may use `stores`; `features` may use everything client-side; `server` never imports client code.

When extending: new domain = schema + repository + service + validation + route + docs touch, in that order. New scene = SCENES window + camera keyframes + overlay + optional car choreography.

Bias: boring, explicit, one way to do each thing. The cinematic ambition lives in the experience, not in the plumbing.
