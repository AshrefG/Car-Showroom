"use client";

import { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { trackProgress } from "@/stores/experience";
import { mapRange } from "@/lib/utils";

const COUNT = 34;

/**
 * Light streaks that fly past the car during the drive scene:
 * the cheapest possible way to sell speed without a real road.
 */
export function SpeedLines() {
  const group = useRef<THREE.Group>(null);

  const material = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: new THREE.Color("#7db4f0"),
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    [],
  );

  const seeds = useMemo(
    () =>
      Array.from({ length: COUNT }, (_, i) => ({
        x: (Math.sin(i * 12.9898) * 43758.5453) % 1,
        y: (Math.sin(i * 78.233) * 12543.2341) % 1,
        z: (Math.sin(i * 3.7) * 9876.123) % 1,
        speed: 0.5 + Math.abs((Math.sin(i * 5.1) * 7919.77) % 1) * 0.8,
      })).map((s) => ({
        x: (Math.abs(s.x) - 0.5) * 18,
        y: Math.abs(s.y) * 4 + 0.2,
        z: Math.abs(s.z) * 40 - 20,
        speed: s.speed,
      })),
    [],
  );

  useFrame((_, rawDelta) => {
    if (!group.current) return;
    // Clamp: a resume frame after the paused frameloop has a huge delta.
    const delta = Math.min(rawDelta, 0.05);
    const p = trackProgress.current;
    const intensity =
      mapRange(p, 0.68, 0.73, 0, 1) * (1 - mapRange(p, 0.84, 0.89, 0, 1));

    material.opacity = intensity * 0.55;
    group.current.visible = intensity > 0.01;
    if (!group.current.visible) return;

    // Streaks rush toward -Z (the world moves; the car stands still).
    for (const child of group.current.children) {
      child.position.z -= delta * 55 * intensity * (child.userData.speed as number);
      if (child.position.z < -22) child.position.z += 44;
    }
  });

  return (
    <group ref={group} visible={false}>
      {seeds.map((seed, i) => (
        <mesh
          key={i}
          position={[seed.x, seed.y, seed.z]}
          userData={{ speed: seed.speed }}
          material={material}
        >
          <boxGeometry args={[0.02, 0.02, 2.6]} />
        </mesh>
      ))}
    </group>
  );
}
