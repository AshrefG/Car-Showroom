/**
 * Graceful degradation ladder:
 *  high   - reflections, volumetrics, bloom + depth of field
 *  medium - bloom, no reflective floor, reduced particles
 *  low    - flat lighting, no post-processing, capped DPR
 *  static - no WebGL at all; the DOM poster experience renders instead
 */
export type QualityTier = "high" | "medium" | "low" | "static";

export function detectQuality(): QualityTier {
  if (typeof window === "undefined") return "medium";

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return "static";
  }

  let gl: WebGLRenderingContext | WebGL2RenderingContext | null = null;
  try {
    const canvas = document.createElement("canvas");
    gl = canvas.getContext("webgl2") ?? canvas.getContext("webgl");
  } catch {
    gl = null;
  }
  if (!gl) return "static";

  const cores = navigator.hardwareConcurrency ?? 4;
  const memory = (navigator as { deviceMemory?: number }).deviceMemory;
  const isMobile = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);

  if (isMobile) return cores >= 8 ? "medium" : "low";
  if (cores >= 8 && (memory === undefined || memory >= 8)) return "high";
  if (cores >= 4) return "medium";
  return "low";
}
