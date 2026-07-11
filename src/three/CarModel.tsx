"use client";

import { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { RoundedBox, useGLTF } from "@react-three/drei";
import { PAINTS } from "@/constants/design";
import { trackProgress, useExperienceStore } from "@/stores/experience";
import { mapRange } from "@/lib/utils";

/**
 * The hero vehicle. A deliberately stylized concept silhouette built
 * from primitives, so the experience ships with zero heavy assets.
 * Drop a real GLB at public/models/bmw.glb and set
 * NEXT_PUBLIC_CAR_MODEL_URL to swap it in without touching code.
 *
 * Car convention: front faces +Z, driver side +X.
 */

const CAR_MODEL_URL = process.env.NEXT_PUBLIC_CAR_MODEL_URL ?? "/models/bmw.glb";

export function CarModel() {
  const group = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (!group.current) return;
    const p = trackProgress.current;

    // Configurator turntable: a slow, confident rotation once the car
    // is back in the studio. Everywhere else the car faces the journey.
    const turntable = mapRange(p, 0.86, 1, 0, 1);
    const idleSpin = turntable > 0
      ? Math.sin(state.clock.elapsedTime * 0.12) * 0.35
      : 0;
    group.current.rotation.y = THREE.MathUtils.damp(
      group.current.rotation.y,
      turntable * (0.5 + idleSpin),
      2,
      delta,
    );

    // Drive scene: subtle body float sells suspension and speed.
    const driving = driveIntensity(p);
    group.current.position.y =
      driving * Math.sin(state.clock.elapsedTime * 9) * 0.012;
  });

  return (
    <group ref={group}>
      {CAR_MODEL_URL ? <GltfCar url={CAR_MODEL_URL} /> : <ConceptCar />}
    </group>
  );
}

function driveIntensity(p: number) {
  return (
    mapRange(p, 0.68, 0.74, 0, 1) * (1 - mapRange(p, 0.84, 0.9, 0, 1))
  );
}

/* ------------------------------------------------------------------ */
/* GLB variant                                                         */
/* ------------------------------------------------------------------ */

function GltfCar({ url }: { url: string }) {
  const { scene } = useGLTF(url);
  const paintId = useExperienceStore((s) => s.paint);
  const paintHex =
    PAINTS.find((paint) => paint.id === paintId)?.hex ?? "#1866B4";

  // Same car-paint recipe as the concept car, driven by the configurator.
  const paint = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        metalness: 0.85,
        roughness: 0.32,
        clearcoat: 1,
        clearcoatRoughness: 0.12,
        envMapIntensity: 1.4,
      }),
    [],
  );
  paint.color.set(paintHex);

  // Normalize once: real-car scale, wheels on the floor, centered on origin.
  // Guarded: StrictMode re-runs the memo against the already-scaled scene.
  useMemo(() => {
    if (scene.userData.normalized) return;
    scene.userData.normalized = true;
    const box = new THREE.Box3().setFromObject(scene);
    const size = box.getSize(new THREE.Vector3());
    scene.scale.setScalar(4.8 / Math.max(size.x, size.z));
    const scaled = new THREE.Box3().setFromObject(scene);
    const center = scaled.getCenter(new THREE.Vector3());
    scene.position.set(-center.x, -scaled.min.y, -center.z);
    scene.traverse((obj) => {
      if (!(obj as THREE.Mesh).isMesh) return;
      const mesh = obj as THREE.Mesh;
      mesh.castShadow = true;
      const name = ((mesh.material as THREE.Material | undefined)?.name ?? "").toLowerCase();
      // The painted shell of this model: white base coat, livery decal
      // overlay, and the inner body panels.
      if (/zx1|white4|livery|body/.test(name)) mesh.material = paint;
    });
  }, [scene, paint]);

  return <primitive object={scene} />;
}

useGLTF.preload("/models/bmw.glb");

/* ------------------------------------------------------------------ */
/* Procedural concept silhouette                                       */
/* ------------------------------------------------------------------ */

function ConceptCar() {
  const paintId = useExperienceStore((s) => s.paint);
  const paintHex = useMemo(
    () => PAINTS.find((paint) => paint.id === paintId)?.hex ?? "#1866B4",
    [paintId],
  );

  const paint = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color(paintHex),
        metalness: 0.85,
        roughness: 0.32,
        clearcoat: 1,
        clearcoatRoughness: 0.12,
        envMapIntensity: 1.4,
      }),
    [paintHex],
  );

  const glass = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color("#070a0f"),
        metalness: 0.2,
        roughness: 0.05,
        envMapIntensity: 2.2,
      }),
    [],
  );

  const trim = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color("#14181d"),
        metalness: 0.6,
        roughness: 0.5,
      }),
    [],
  );

  return (
    <group>
      {/* Lower body */}
      <RoundedBox
        args={[1.86, 0.5, 4.5]}
        radius={0.14}
        smoothness={4}
        position={[0, 0.45, 0]}
        castShadow
        material={paint}
      />
      {/* Shoulder line accent slab */}
      <RoundedBox
        args={[1.9, 0.14, 3.6]}
        radius={0.07}
        smoothness={4}
        position={[0, 0.66, -0.1]}
        material={paint}
      />
      {/* Greenhouse */}
      <RoundedBox
        args={[1.5, 0.4, 2.3]}
        radius={0.16}
        smoothness={4}
        position={[0, 0.92, -0.25]}
        material={glass}
      />
      {/* Nose taper */}
      <RoundedBox
        args={[1.7, 0.3, 0.9]}
        radius={0.12}
        smoothness={4}
        position={[0, 0.42, 2.0]}
        rotation={[0.06, 0, 0]}
        material={paint}
      />
      {/* Rear deck */}
      <RoundedBox
        args={[1.78, 0.26, 0.7]}
        radius={0.1}
        smoothness={4}
        position={[0, 0.62, -1.95]}
        material={paint}
      />

      <LightSignature />
      <Doors paint={paint} />
      <Interior trim={trim} />

      <Wheel position={[0.86, 0.34, 1.42]} />
      <Wheel position={[-0.86, 0.34, 1.42]} />
      <Wheel position={[0.86, 0.34, -1.42]} />
      <Wheel position={[-0.86, 0.34, -1.42]} />
    </group>
  );
}

/** Front kidneys + headlight strips + rear light bar, progress-driven. */
function LightSignature() {
  const rear = useRef<THREE.MeshStandardMaterial>(null);

  const kidney = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color("#0a0f14"),
        emissive: new THREE.Color("#bfe0ff"),
        emissiveIntensity: 0.4,
        toneMapped: false,
      }),
    [],
  );

  useFrame(() => {
    const p = trackProgress.current;
    // Ignition: lights breathe on during the first moments.
    const on = mapRange(p, 0.015, 0.06, 0, 1);
    const brake = mapRange(p, 0.84, 0.88, 0, 0.6);
    kidney.emissiveIntensity = 0.4 + on * 3.2;
    if (rear.current) rear.current.emissiveIntensity = 0.3 + on * 1.6 + brake;
  });

  return (
    <group>
      {/* Kidney signature */}
      {[-0.27, 0.27].map((x) => (
        <mesh key={x} position={[x, 0.5, 2.26]} material={kidney}>
          <planeGeometry args={[0.3, 0.24]} />
        </mesh>
      ))}
      {/* Headlight blades */}
      {[-0.62, 0.62].map((x) => (
        <mesh key={x} position={[x, 0.56, 2.255]}>
          <planeGeometry args={[0.34, 0.05]} />
          <meshStandardMaterial
            color="#0a0f14"
            emissive="#dff1ff"
            emissiveIntensity={2.4}
            toneMapped={false}
          />
        </mesh>
      ))}
      {/* Full-width rear light bar */}
      <mesh position={[0, 0.62, -2.26]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[1.5, 0.06]} />
        <meshStandardMaterial
          ref={rear}
          color="#0a0505"
          emissive="#ff2a2a"
          emissiveIntensity={0.3}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}

/** Swan doors that open as the visitor approaches, then seal shut. */
function Doors({ paint }: { paint: THREE.Material }) {
  const left = useRef<THREE.Group>(null);
  const right = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    const p = trackProgress.current;
    const open =
      mapRange(p, 0.3, 0.38, 0, 1) * (1 - mapRange(p, 0.5, 0.56, 0, 1));
    const angle = open * 0.85;
    if (left.current) {
      left.current.rotation.y = THREE.MathUtils.damp(
        left.current.rotation.y,
        angle,
        6,
        delta,
      );
    }
    if (right.current) {
      right.current.rotation.y = THREE.MathUtils.damp(
        right.current.rotation.y,
        -angle,
        6,
        delta,
      );
    }
  });

  return (
    <>
      {/* Hinge sits at the front edge of each door panel */}
      <group ref={left} position={[0.95, 0.55, 1.0]}>
        <RoundedBox
          args={[0.07, 0.44, 1.5]}
          radius={0.03}
          smoothness={2}
          position={[0, 0, -0.75]}
          material={paint}
        />
      </group>
      <group ref={right} position={[-0.95, 0.55, 1.0]}>
        <RoundedBox
          args={[0.07, 0.44, 1.5]}
          radius={0.03}
          smoothness={2}
          position={[0, 0, -0.75]}
          material={paint}
        />
      </group>
    </>
  );
}

/** Cabin: seats, dashboard and a live display strip for the cockpit shot. */
function Interior({ trim }: { trim: THREE.Material }) {
  const display = useRef<THREE.MeshStandardMaterial>(null);
  const cabinGlow = useRef<THREE.PointLight>(null);

  useFrame((state) => {
    const p = trackProgress.current;
    // Interior wakes up as the doors open, peaks in the cockpit scene.
    const awake = mapRange(p, 0.32, 0.46, 0, 1);
    const pulse = 0.85 + Math.sin(state.clock.elapsedTime * 2.2) * 0.15;
    if (display.current) display.current.emissiveIntensity = awake * 2.6 * pulse;
    if (cabinGlow.current) cabinGlow.current.intensity = awake * 1.6;
  });

  return (
    <group>
      {/* Seats */}
      {[0.42, -0.42].map((x) => (
        <group key={x}>
          <RoundedBox
            args={[0.52, 0.16, 0.6]}
            radius={0.06}
            smoothness={2}
            position={[x, 0.62, -0.45]}
            material={trim}
          />
          <RoundedBox
            args={[0.52, 0.55, 0.14]}
            radius={0.06}
            smoothness={2}
            position={[x, 0.9, -0.78]}
            rotation={[-0.18, 0, 0]}
            material={trim}
          />
        </group>
      ))}
      {/* Dashboard */}
      <RoundedBox
        args={[1.5, 0.2, 0.42]}
        radius={0.08}
        smoothness={2}
        position={[0, 0.78, 0.55]}
        material={trim}
      />
      {/* Curved display strip */}
      <mesh position={[0, 0.92, 0.5]} rotation={[-0.25, 0, 0]}>
        <planeGeometry args={[1.2, 0.14]} />
        <meshStandardMaterial
          ref={display}
          color="#05080c"
          emissive="#2f7fe0"
          emissiveIntensity={0}
          toneMapped={false}
        />
      </mesh>
      {/* Steering wheel */}
      <mesh position={[0.42, 0.86, 0.32]} rotation={[1.25, 0, 0]}>
        <torusGeometry args={[0.17, 0.025, 12, 32]} />
        <meshStandardMaterial color="#1a1f26" metalness={0.4} roughness={0.5} />
      </mesh>
      <pointLight
        ref={cabinGlow}
        position={[0, 1.0, -0.2]}
        color="#3d86e8"
        intensity={0}
        distance={2.4}
      />
    </group>
  );
}

function Wheel({ position }: { position: [number, number, number] }) {
  const wheel = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (!wheel.current) return;
    const p = trackProgress.current;
    const speed = 2 + driveIntensity(p) * 42;
    // Clamp: the frameloop pauses out of view; a resume frame has a huge delta.
    wheel.current.rotation.x -= speed * Math.min(delta, 0.05);
  });

  return (
    <group position={position}>
      <group ref={wheel}>
        {/* Tire */}
        <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.34, 0.34, 0.26, 32]} />
          <meshStandardMaterial color="#0b0d10" roughness={0.9} />
        </mesh>
        {/* Rim */}
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.21, 0.21, 0.27, 24]} />
          <meshStandardMaterial color="#3a4148" metalness={0.9} roughness={0.25} />
        </mesh>
        {/* Spokes */}
        {[0, 1, 2, 3, 4].map((i) => (
          <mesh
            key={i}
            rotation={[(i * Math.PI * 2) / 5, 0, 0]}
            position={[0, 0, 0]}
          >
            <boxGeometry args={[0.3, 0.05, 0.36]} />
            <meshStandardMaterial
              color="#22262c"
              metalness={0.85}
              roughness={0.3}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}
