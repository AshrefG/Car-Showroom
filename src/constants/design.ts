/**
 * Design-system constants shared between DOM and canvas.
 * The z-index scale is the only place layers are defined; never
 * use arbitrary z values in components.
 */

export const Z = {
  canvas: 0,
  scene: 10,
  nav: 40,
  overlay: 50,
  toast: 60,
} as const;

/**
 * The cinematic track: one continuous scroll journey.
 * Each scene owns a window of the 0..1 scroll progress of the track.
 * Windows overlap slightly so scenes cross-fade instead of cutting.
 */
export const TRACK_HEIGHT_VH = 800;

export interface SceneRange {
  id: string;
  start: number;
  end: number;
}

export const SCENES = {
  ignition: { id: "ignition", start: 0.0, end: 0.13 },
  design: { id: "design", start: 0.11, end: 0.3 },
  doors: { id: "doors", start: 0.28, end: 0.44 },
  cockpit: { id: "cockpit", start: 0.42, end: 0.58 },
  performance: { id: "performance", start: 0.56, end: 0.72 },
  drive: { id: "drive", start: 0.7, end: 0.86 },
  configurator: { id: "configurator", start: 0.84, end: 1.0 },
} as const satisfies Record<string, SceneRange>;

export type SceneId = keyof typeof SCENES;

/** Shared spring/easing vocabulary. Motion always means something. */
export const EASE_CINEMATIC = [0.16, 1, 0.3, 1] as const;

export const SPRING_FIRM = { type: "spring", stiffness: 260, damping: 28 } as const;
export const SPRING_SOFT = { type: "spring", stiffness: 120, damping: 22 } as const;

/** Real BMW exterior paints used by the live configurator. */
export const PAINTS = [
  { id: "portimao", name: "Portimao Blue", hex: "#1866B4" },
  { id: "alpine", name: "Alpine White", hex: "#EDF0F2" },
  { id: "sapphire", name: "Black Sapphire", hex: "#12161C" },
  { id: "brooklyn", name: "Brooklyn Grey", hex: "#71767A" },
  { id: "vermont", name: "Vermont Bronze", hex: "#7A5C48" },
] as const;

export type PaintId = (typeof PAINTS)[number]["id"];
