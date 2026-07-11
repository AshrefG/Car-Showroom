"use client";

import { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { trackProgress } from "@/stores/experience";
import { clamp } from "@/lib/utils";

/**
 * Scroll-driven camera path. Keyframes are authored against the scene
 * windows in src/constants/design.ts; between keyframes the rig eases,
 * and damping smooths out scroll velocity so the shot always feels
 * operated, never scrubbed.
 */

interface CameraKey {
  t: number;
  position: [number, number, number];
  look: [number, number, number];
}

// Front of the car faces +Z.
const KEYS: CameraKey[] = [
  { t: 0.0, position: [0.5, 0.85, 5.6], look: [0, 0.6, 0] }, // face to face
  { t: 0.13, position: [2.4, 1.0, 4.9], look: [0, 0.6, 0] }, // begin the walk
  { t: 0.22, position: [5.3, 1.35, 1.4], look: [0, 0.6, 0] }, // profile sweep
  { t: 0.3, position: [4.4, 1.25, -1.4], look: [0, 0.6, 0] }, // rear quarter
  { t: 0.38, position: [3.2, 1.1, 1.0], look: [0, 0.72, 0] }, // doors opening
  { t: 0.44, position: [1.9, 1.0, 0.6], look: [0.2, 0.78, 0] }, // stepping in
  { t: 0.52, position: [0.4, 1.02, -0.15], look: [0, 0.8, 5] }, // seated
  { t: 0.58, position: [0.38, 1.0, -0.3], look: [0.1, 0.78, 5] }, // cockpit hold
  { t: 0.66, position: [-3.5, 0.7, -4.3], look: [0, 0.55, 0] }, // power stance
  { t: 0.74, position: [0, 1.9, -6.4], look: [0, 0.7, 4] }, // chase begins
  { t: 0.84, position: [0.6, 1.6, -6.9], look: [0, 0.7, 4] }, // full speed
  { t: 0.92, position: [3.7, 1.25, 4.5], look: [0, 0.55, 0] }, // studio return
  { t: 1.0, position: [2.9, 1.05, 5.2], look: [0, 0.55, 0] }, // beauty shot
];

export function CameraRig() {
  const targetPos = useMemo(() => new THREE.Vector3(), []);
  const targetLook = useMemo(() => new THREE.Vector3(), []);
  const currentLook = useRef(new THREE.Vector3(0, 0.6, 0));

  // C1-continuous splines through the keyframes: the camera never
  // decelerates to a stop at a key, which read as scroll stutter.
  const positionCurve = useMemo(
    () =>
      new THREE.CatmullRomCurve3(
        KEYS.map((k) => new THREE.Vector3(...k.position)),
        false,
        "centripetal",
      ),
    [],
  );
  const lookCurve = useMemo(
    () =>
      new THREE.CatmullRomCurve3(
        KEYS.map((k) => new THREE.Vector3(...k.look)),
        false,
        "centripetal",
      ),
    [],
  );

  useFrame((state, delta) => {
    // Frameloop pauses out of view; clamp so the resume frame can't jump.
    const dt = Math.min(delta, 0.05);
    const p = clamp(trackProgress.current, 0, 1);

    // Map track progress to curve parameter via the keyframe times.
    let i = 0;
    while (i < KEYS.length - 2 && KEYS[i + 1]!.t < p) i += 1;
    const from = KEYS[i]!;
    const to = KEYS[i + 1]!;
    const span = Math.max(to.t - from.t, 1e-5);
    const local = clamp((p - from.t) / span, 0, 1);
    const u = (i + local) / (KEYS.length - 1);

    positionCurve.getPoint(u, targetPos);
    lookCurve.getPoint(u, targetLook);

    // Damped follow: scroll jitter never reaches the lens.
    const lambda = 4.5;
    state.camera.position.x = THREE.MathUtils.damp(state.camera.position.x, targetPos.x, lambda, dt);
    state.camera.position.y = THREE.MathUtils.damp(state.camera.position.y, targetPos.y, lambda, dt);
    state.camera.position.z = THREE.MathUtils.damp(state.camera.position.z, targetPos.z, lambda, dt);

    currentLook.current.x = THREE.MathUtils.damp(currentLook.current.x, targetLook.x, lambda, dt);
    currentLook.current.y = THREE.MathUtils.damp(currentLook.current.y, targetLook.y, lambda, dt);
    currentLook.current.z = THREE.MathUtils.damp(currentLook.current.z, targetLook.z, lambda, dt);

    state.camera.lookAt(currentLook.current);
  });

  return null;
}
