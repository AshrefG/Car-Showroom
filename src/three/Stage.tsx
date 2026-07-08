"use client";

import { useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import {
  Environment,
  Lightformer,
  MeshReflectorMaterial,
  Sparkles,
} from "@react-three/drei";
import { trackProgress, useExperienceStore } from "@/stores/experience";
import { mapRange } from "@/lib/utils";

/**
 * The showroom stage: lighting, floor, atmosphere. The environment
 * map is built from Lightformers (no network HDRI download), so the
 * paint always has something to reflect.
 */
export function Stage() {
  const quality = useExperienceStore((s) => s.quality);
  const fog = useRef<THREE.FogExp2>(null);
  const keyLight = useRef<THREE.SpotLight>(null);
  const rimLight = useRef<THREE.SpotLight>(null);

  useFrame(() => {
    const p = trackProgress.current;
    // Drive scene: the studio dissolves into deep, fast night air.
    const drive =
      mapRange(p, 0.68, 0.74, 0, 1) * (1 - mapRange(p, 0.86, 0.92, 0, 1));
    if (fog.current) fog.current.density = 0.028 + drive * 0.05;
    if (keyLight.current) keyLight.current.intensity = 260 * (1 - drive * 0.65);
    if (rimLight.current) rimLight.current.intensity = 180 + drive * 240;
  });

  return (
    <>
      <color attach="background" args={["#050708"]} />
      <fogExp2 ref={fog} attach="fog" args={["#050708", 0.028]} />

      <ambientLight intensity={0.12} />

      {/* Key: the main showroom shaft from high front-right */}
      <spotLight
        ref={keyLight}
        position={[4, 6.5, 4]}
        angle={0.45}
        penumbra={0.7}
        intensity={260}
        color="#eaf2ff"
        castShadow={quality === "high"}
      />
      {/* Rim: cool edge light from behind, carves the silhouette */}
      <spotLight
        ref={rimLight}
        position={[-5, 4, -6]}
        angle={0.6}
        penumbra={0.9}
        intensity={180}
        color="#3d86e8"
      />
      {/* Fill: barely-there warm bounce from the floor */}
      <pointLight position={[0, 0.2, 3]} intensity={6} color="#2a3a52" />

      <Floor quality={quality} />

      {quality !== "low" && (
        <Sparkles
          count={quality === "high" ? 120 : 60}
          scale={[16, 6, 16]}
          position={[0, 3, 0]}
          size={1.6}
          speed={0.25}
          opacity={0.35}
          color="#9cc4f5"
        />
      )}

      {/* Studio environment built from light panels; zero downloads */}
      <Environment resolution={quality === "high" ? 256 : 128} frames={1}>
        <Lightformer
          intensity={3}
          position={[0, 5, 0]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[10, 6, 1]}
          color="#dfeaff"
        />
        <Lightformer
          intensity={1.4}
          position={[-6, 1.5, 2]}
          rotation={[0, Math.PI / 2, 0]}
          scale={[8, 1.4, 1]}
          color="#8fb8ef"
        />
        <Lightformer
          intensity={1.1}
          position={[6, 1.2, -2]}
          rotation={[0, -Math.PI / 2, 0]}
          scale={[8, 1, 1]}
          color="#ffffff"
        />
      </Environment>
    </>
  );
}

function Floor({ quality }: { quality: string }) {
  if (quality === "high") {
    return (
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <circleGeometry args={[26, 48]} />
        <MeshReflectorMaterial
          blur={[280, 90]}
          resolution={1024}
          mixBlur={1}
          mixStrength={22}
          roughness={0.9}
          depthScale={1.1}
          minDepthThreshold={0.4}
          maxDepthThreshold={1.3}
          color="#070a0d"
          metalness={0.6}
        />
      </mesh>
    );
  }
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
      <circleGeometry args={[26, 32]} />
      <meshStandardMaterial color="#070a0d" metalness={0.5} roughness={0.85} />
    </mesh>
  );
}
