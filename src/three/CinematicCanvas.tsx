"use client";

import { Suspense, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import { CarModel } from "@/three/CarModel";
import { CameraRig } from "@/three/CameraRig";
import { Stage } from "@/three/Stage";
import { SpeedLines } from "@/three/SpeedLines";
import { Effects } from "@/three/Effects";
import { useExperienceStore } from "@/stores/experience";

/**
 * The single WebGL surface behind the whole cinematic track.
 * Imported with next/dynamic ({ ssr: false }) from the Experience,
 * so it never blocks first paint and never renders on the server.
 */
export default function CinematicCanvas() {
  const quality = useExperienceStore((s) => s.quality);
  const canvasActive = useExperienceStore((s) => s.canvasActive);
  const setReady = useExperienceStore((s) => s.setReady);

  useEffect(() => {
    return () => setReady(false);
  }, [setReady]);

  return (
    <Canvas
      camera={{ position: [0.5, 0.85, 5.6], fov: 32, near: 0.1, far: 80 }}
      dpr={quality === "high" ? [1, 1.75] : [1, 1.25]}
      shadows={quality === "high"}
      frameloop={canvasActive ? "always" : "never"}
      gl={{
        antialias: quality === "low",
        powerPreference: "high-performance",
        alpha: false,
      }}
      onCreated={() => setReady(true)}
      aria-hidden
      style={{ position: "absolute", inset: 0 }}
    >
      <Suspense fallback={null}>
        <Stage />
        <CarModel />
        <SpeedLines />
        <CameraRig />
        <Effects />
      </Suspense>
    </Canvas>
  );
}
