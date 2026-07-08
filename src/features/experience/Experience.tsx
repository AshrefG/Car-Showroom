"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef } from "react";
import {
  useInView,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import { TRACK_HEIGHT_VH } from "@/constants/design";
import { trackProgress, useExperienceStore } from "@/stores/experience";
import { detectQuality } from "@/three/quality";
import { SceneOverlays, TrackProgressProvider } from "./scenes";
import { StaticJourney } from "./StaticJourney";

const CinematicCanvas = dynamic(() => import("@/three/CinematicCanvas"), {
  ssr: false,
  loading: () => <CanvasVeil />,
});

/**
 * The cinematic track: an 800vh scroll journey with a sticky viewport.
 * The WebGL stage and the DOM scene overlays both read the same
 * scroll progress, so picture and typography move as one.
 */
export function Experience() {
  const trackRef = useRef<HTMLDivElement>(null);
  const quality = useExperienceStore((s) => s.quality);
  const setQuality = useExperienceStore((s) => s.setQuality);
  const setCanvasActive = useExperienceStore((s) => s.setCanvasActive);

  useEffect(() => {
    setQuality(detectQuality());
  }, [setQuality]);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    trackProgress.current = value;
  });

  // Pause the render loop once the journey is far behind the visitor.
  const inView = useInView(trackRef, { margin: "600px 0px 600px 0px" });
  useEffect(() => {
    setCanvasActive(inView);
  }, [inView, setCanvasActive]);

  if (quality === "static") {
    return <StaticJourney />;
  }

  return (
    <div
      ref={trackRef}
      className="relative"
      style={{ height: `${TRACK_HEIGHT_VH}vh` }}
    >
      <div className="sticky top-0 h-[100dvh] overflow-hidden">
        <CinematicCanvas />
        <TrackProgressProvider value={scrollYProgress}>
          <SceneOverlays />
        </TrackProgressProvider>
      </div>
      {/* Anchor for the nav: lands the visitor inside the configurator */}
      <div
        id="configure"
        aria-hidden
        className="absolute left-0 h-px w-px"
        style={{ top: "86%" }}
      />
    </div>
  );
}

/** Shown while the WebGL bundle streams in: a quiet, lit void. */
function CanvasVeil() {
  return (
    <div
      aria-hidden
      className="absolute inset-0 bg-carbon-950"
      style={{
        backgroundImage:
          "radial-gradient(ellipse 70% 45% at 50% 62%, rgba(28,105,212,0.14), transparent 70%)",
      }}
    />
  );
}
