"use client";

import {
  Bloom,
  DepthOfField,
  EffectComposer,
  Vignette,
} from "@react-three/postprocessing";
import { useExperienceStore } from "@/stores/experience";

/**
 * Post-processing ladder. Low tier renders raw (no composer at all);
 * medium gets bloom + vignette; high adds depth of field.
 */
export function Effects() {
  const quality = useExperienceStore((s) => s.quality);

  if (quality === "low") return null;

  return (
    <EffectComposer multisampling={quality === "high" ? 4 : 0}>
      <Bloom
        mipmapBlur
        intensity={0.65}
        luminanceThreshold={0.82}
        luminanceSmoothing={0.2}
      />
      {quality === "high" ? (
        <DepthOfField focusDistance={0.012} focalLength={0.06} bokehScale={2.4} />
      ) : (
        <></>
      )}
      <Vignette eskil={false} offset={0.22} darkness={0.78} />
    </EffectComposer>
  );
}
