"use client";

import { createContext, useContext, type ReactNode } from "react";
import {
  motion,
  transform,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/animations/magnetic-button";
import { Counter } from "@/animations/counter";
import { scrollToTarget } from "@/hooks/use-lenis";
import { useExperienceStore } from "@/stores/experience";
import {
  PAINTS,
  SCENES,
  TRACK_HEIGHT_VH,
  type SceneRange,
} from "@/constants/design";
import { FEATURED_VEHICLE } from "@/constants/vehicles";
import { CTA } from "@/constants/site";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/* Progress plumbing                                                    */
/* ------------------------------------------------------------------ */

const TrackContext = createContext<MotionValue<number> | null>(null);

export function TrackProgressProvider({
  value,
  children,
}: {
  value: MotionValue<number>;
  children: ReactNode;
}) {
  return <TrackContext.Provider value={value}>{children}</TrackContext.Provider>;
}

function useTrack() {
  const value = useContext(TrackContext);
  if (!value) throw new Error("useTrack must be used inside the cinematic track");
  return value;
}

/* ------------------------------------------------------------------ */
/* Overlay shell                                                        */
/* ------------------------------------------------------------------ */

interface OverlayProps {
  range: SceneRange;
  children: ReactNode;
  className?: string;
  /** Visible immediately at progress 0 (the opening shot). */
  holdStart?: boolean;
  /** Stays visible through the end of the track (the closing shot). */
  holdEnd?: boolean;
}

/**
 * A scene overlay: typography pinned over the canvas, fading and
 * drifting with scroll so words and camera move together.
 */
function SceneOverlay({ range, children, className, holdStart, holdEnd }: OverlayProps) {
  const progress = useTrack();
  const fade = 0.045;
  const keyframes = [range.start, range.start + fade, range.end - fade, range.end];

  // Function form on purpose: the array form gets promoted to a WAAPI
  // scroll-linked animation, whose timeline disagrees with useScroll on
  // a target taller than the viewport - overlays ghost at ~0.4 opacity.
  const opacity = useTransform(
    progress,
    transform(keyframes, [holdStart ? 1 : 0, 1, 1, holdEnd ? 1 : 0]),
  );
  const y = useTransform(
    progress,
    transform(keyframes, [holdStart ? 0 : 36, 0, 0, holdEnd ? 0 : -36]),
  );
  const pointerEvents = useTransform(opacity, (v) =>
    v > 0.35 ? ("auto" as const) : ("none" as const),
  );

  return (
    <motion.div
      style={{ opacity, y, pointerEvents }}
      className={cn("absolute inset-0 z-10", className)}
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* The journey                                                          */
/* ------------------------------------------------------------------ */

export function SceneOverlays() {
  return (
    <>
      <IgnitionScene />
      <DesignScene />
      <DoorsScene />
      <CockpitScene />
      <PerformanceScene />
      <DriveScene />
      <ConfiguratorScene />
    </>
  );
}

/** Scroll to a given progress point of the cinematic track. */
function scrollToProgress(p: number) {
  const trackPx = (TRACK_HEIGHT_VH / 100) * window.innerHeight;
  scrollToTarget(p * (trackPx - window.innerHeight));
}

function IgnitionScene() {
  return (
    <SceneOverlay range={SCENES.ignition} holdStart>
      <div className="mx-auto flex h-full max-w-[1400px] flex-col justify-end px-6 pb-[12vh] md:px-12">
        <h1 className="display-tight max-w-3xl text-5xl font-extrabold md:text-7xl">
          Sheer driving
          <br />
          pleasure.
        </h1>
        <p className="mt-6 max-w-md text-base leading-relaxed text-frost-muted md:text-lg">
          The BMW showroom, reimagined as one continuous drive through light,
          motion and precision.
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-4">
          <Magnetic>
            <Button
              size="lg"
              onClick={() => scrollToProgress(SCENES.design.start + 0.04)}
            >
              {CTA.begin}
            </Button>
          </Magnetic>
          <Button
            size="lg"
            variant="ghost"
            onClick={() => scrollToTarget("#book")}
          >
            {CTA.testDrive}
          </Button>
        </div>
      </div>
    </SceneOverlay>
  );
}

function DesignScene() {
  return (
    <SceneOverlay range={SCENES.design}>
      <div className="mx-auto flex h-full max-w-[1400px] items-center px-6 md:px-12">
        <div className="max-w-xl">
          <h2 className="display-tight text-4xl font-bold md:text-6xl">
            Design that holds the light.
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-frost-muted">
            Every surface is drawn to move, even at a standstill. Walk around
            it. The car follows you back.
          </p>
        </div>
      </div>
    </SceneOverlay>
  );
}

function DoorsScene() {
  return (
    <SceneOverlay range={SCENES.doors}>
      <div className="mx-auto flex h-full max-w-[1400px] items-end justify-end px-6 pb-[16vh] md:px-12">
        <div className="max-w-md text-right">
          <h2 className="display-tight text-4xl font-bold md:text-6xl">
            Step inside.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-frost-muted">
            The doors open onto a driver-first cabin, already awake.
          </p>
        </div>
      </div>
    </SceneOverlay>
  );
}

function CockpitScene() {
  const features = ["Curved display", "Head-up display", "Ambient light"];
  return (
    <SceneOverlay range={SCENES.cockpit}>
      <div className="mx-auto flex h-full max-w-[1400px] flex-col justify-between px-6 py-[14vh] md:px-12">
        <h2 className="display-tight max-w-lg text-4xl font-bold md:text-6xl">
          A cockpit that knows you.
        </h2>
        <div className="flex flex-wrap gap-3">
          {features.map((feature) => (
            <span
              key={feature}
              className="glass rounded-full px-5 py-2.5 font-mono text-sm text-frost"
            >
              {feature}
            </span>
          ))}
        </div>
      </div>
    </SceneOverlay>
  );
}

function PerformanceScene() {
  const stats = [
    { value: FEATURED_VEHICLE.power, label: "hp", decimals: 0 },
    { value: FEATURED_VEHICLE.acceleration, label: "s to 100 km/h", decimals: 1 },
    { value: FEATURED_VEHICLE.torque, label: "Nm", decimals: 0 },
  ];
  return (
    <SceneOverlay range={SCENES.performance}>
      <div className="mx-auto flex h-full max-w-[1400px] flex-col justify-end gap-10 px-6 pb-[12vh] md:px-12">
        <h2 className="display-tight text-4xl font-bold md:text-6xl">
          Precision, measured.
        </h2>
        <div className="flex flex-wrap gap-x-14 gap-y-8">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col gap-1">
              <span className="font-mono text-5xl font-medium text-frost md:text-6xl">
                <Counter value={stat.value} decimals={stat.decimals} />
              </span>
              <span className="text-sm text-frost-muted">{stat.label}</span>
            </div>
          ))}
        </div>
        <p className="text-sm text-frost-dim">
          Figures for the {FEATURED_VEHICLE.name} {FEATURED_VEHICLE.variant}.
        </p>
      </div>
    </SceneOverlay>
  );
}

function DriveScene() {
  return (
    <SceneOverlay range={SCENES.drive}>
      <div className="mx-auto flex h-full max-w-[1400px] items-end px-6 pb-[18vh] md:px-12">
        <div className="max-w-xl">
          <h2 className="display-tight text-4xl font-bold md:text-6xl">
            Every road becomes yours.
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-frost-muted">
            All-wheel grip. Adaptive damping. Total composure at speed.
          </p>
        </div>
      </div>
    </SceneOverlay>
  );
}

function ConfiguratorScene() {
  const paint = useExperienceStore((s) => s.paint);
  const setPaint = useExperienceStore((s) => s.setPaint);
  const active = PAINTS.find((p) => p.id === paint);

  return (
    <SceneOverlay range={SCENES.configurator} holdEnd>
      <div className="mx-auto flex h-full max-w-[1400px] flex-col justify-end gap-8 px-6 pb-[10vh] md:px-12">
        <div>
          <h2 className="display-tight text-4xl font-bold md:text-6xl">
            Make it yours.
          </h2>
          <p className="mt-4 max-w-md text-base leading-relaxed text-frost-muted">
            Five exterior paints, applied live. The light does the rest.
          </p>
        </div>
        <div
          className="flex flex-wrap items-center gap-5"
          role="radiogroup"
          aria-label="Exterior paint"
        >
          {PAINTS.map((option) => (
            <button
              key={option.id}
              type="button"
              role="radio"
              aria-checked={paint === option.id}
              aria-label={option.name}
              onClick={() => setPaint(option.id)}
              className={cn(
                "size-11 rounded-full border-2 transition-all duration-300",
                paint === option.id
                  ? "scale-110 border-accent-bright shadow-[0_0_24px_rgba(28,105,212,0.45)]"
                  : "border-white/20 hover:border-white/50",
              )}
              style={{ backgroundColor: option.hex }}
            />
          ))}
          <span className="ml-1 font-mono text-sm text-frost-muted">
            {active?.name}
          </span>
        </div>
        <div>
          <Magnetic>
            <Button size="lg" onClick={() => scrollToTarget("#book")}>
              {CTA.testDrive}
            </Button>
          </Magnetic>
        </div>
      </div>
    </SceneOverlay>
  );
}
