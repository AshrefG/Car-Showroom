"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
  useVelocity,
  useSpring,
  type AnimationPlaybackControls,
} from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { RevealWords, FadeUp } from "@/animations/reveal";
import { scrollToTarget } from "@/hooks/use-lenis";
import { useExperienceStore } from "@/stores/experience";
import { VEHICLES, type VehicleSummary } from "@/constants/vehicles";
import { CTA } from "@/constants/site";
import { cn, clamp } from "@/lib/utils";

/**
 * The range: an infinite momentum carousel. Manual pointer physics on
 * a single motion value; the rendered track is a wrapped transform of
 * it, so the loop is seamless in both directions. Velocity leans the
 * cards; release snaps to the nearest card via inertia.
 */

const GAP = 24;

function wrapValue(min: number, max: number, value: number) {
  const range = max - min;
  return min + (((value - min) % range) + range) % range;
}

export function RangeSection() {
  return (
    <section id="range" className="relative overflow-hidden py-28 md:py-40">
      <div className="mx-auto max-w-[1400px] px-6 md:px-12">
        <RevealWords
          text="The range, in motion."
          className="display-tight max-w-2xl text-4xl font-bold md:text-6xl"
        />
        <FadeUp delay={0.15}>
          <p className="mt-5 max-w-md text-base leading-relaxed text-frost-muted">
            Six characters, one badge. Drag through the lineup or let it glide.
          </p>
        </FadeUp>
      </div>
      <FadeUp delay={0.25} className="mt-14">
        <ModelCarousel vehicles={VEHICLES} />
      </FadeUp>
    </section>
  );
}

function ModelCarousel({ vehicles }: { vehicles: VehicleSummary[] }) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const [unit, setUnit] = useState(0); // card width + gap
  const reduce = useReducedMotion();

  const x = useMotionValue(0);
  const loopWidth = unit * vehicles.length;
  const trackX = useTransform(x, (v) =>
    loopWidth > 0 ? wrapValue(-loopWidth, 0, v) : 0,
  );

  // Velocity lean: fast drags tilt the whole track, sells the momentum.
  const velocity = useVelocity(x);
  const smoothVelocity = useSpring(velocity, { stiffness: 220, damping: 40 });
  const skewX = useTransform(smoothVelocity, (v) =>
    reduce ? 0 : clamp(v / 1400, -4, 4) * -1,
  );

  // Measure card width responsively.
  useEffect(() => {
    function measure() {
      const card = viewportRef.current?.querySelector<HTMLElement>("[data-card]");
      if (card) setUnit(card.offsetWidth + GAP);
    }
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const dragState = useRef({
    active: false,
    startPointer: 0,
    startX: 0,
    moved: false,
  });
  const animationRef = useRef<AnimationPlaybackControls | null>(null);

  function snapTo(target: number, velocityPx = 0) {
    animationRef.current?.stop();
    if (reduce) {
      x.set(Math.round(target / unit) * unit);
      return;
    }
    animationRef.current = animate(x, target, {
      type: "inertia",
      velocity: velocityPx,
      power: 0.5,
      timeConstant: 260,
      modifyTarget: (t) => Math.round(t / unit) * unit,
      restDelta: 0.5,
    });
  }

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    if (unit === 0) return;
    animationRef.current?.stop();
    dragState.current = {
      active: true,
      startPointer: event.clientX,
      startX: x.get(),
      moved: false,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    const drag = dragState.current;
    if (!drag.active) return;
    const delta = event.clientX - drag.startPointer;
    if (Math.abs(delta) > 6) drag.moved = true;
    x.set(drag.startX + delta);
  }

  function onPointerUp() {
    const drag = dragState.current;
    if (!drag.active) return;
    drag.active = false;
    snapTo(x.get(), x.getVelocity());
  }

  function step(direction: 1 | -1) {
    if (unit === 0) return;
    const target = (Math.round(x.get() / unit) + direction) * unit;
    animationRef.current?.stop();
    if (reduce) {
      x.set(target);
      return;
    }
    animationRef.current = animate(x, target, {
      type: "spring",
      stiffness: 180,
      damping: 26,
    });
  }

  // The list is rendered three times so the wrap is never visible.
  const loop = [...vehicles, ...vehicles, ...vehicles];

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="BMW range"
      className="relative"
    >
      <div
        ref={viewportRef}
        tabIndex={0}
        aria-label="Vehicle list. Use the left and right arrow keys to browse."
        className="cursor-grab touch-pan-y overflow-hidden py-4 active:cursor-grabbing"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") {
            event.preventDefault();
            step(-1);
          }
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            step(1);
          }
        }}
        onClickCapture={(event) => {
          // A drag is not a click: protect card CTAs from misfires.
          if (dragState.current.moved) {
            event.preventDefault();
            event.stopPropagation();
          }
        }}
      >
        <motion.ul
          className="flex w-max will-change-transform"
          style={{ x: trackX, skewX, gap: GAP }}
        >
          {loop.map((vehicle, index) => (
            <VehicleCard
              key={`${vehicle.slug}-${index}`}
              vehicle={vehicle}
              ariaHidden={index >= vehicles.length}
            />
          ))}
        </motion.ul>
      </div>

      <div className="mx-auto mt-8 flex max-w-[1400px] justify-end gap-3 px-6 md:px-12">
        <button
          type="button"
          aria-label="Previous model"
          onClick={() => step(1)}
          className="flex size-12 items-center justify-center rounded-full border border-white/15 text-frost transition-colors duration-200 hover:border-white/40 active:scale-95"
        >
          <ChevronLeft className="size-5" strokeWidth={2} />
        </button>
        <button
          type="button"
          aria-label="Next model"
          onClick={() => step(-1)}
          className="flex size-12 items-center justify-center rounded-full border border-white/15 text-frost transition-colors duration-200 hover:border-white/40 active:scale-95"
        >
          <ChevronRight className="size-5" strokeWidth={2} />
        </button>
      </div>
    </div>
  );
}

const CARD_GLOWS = [
  "radial-gradient(ellipse 90% 60% at 85% 0%, rgba(28,105,212,0.22), transparent 65%)",
  "radial-gradient(ellipse 90% 60% at 15% 0%, rgba(28,105,212,0.16), transparent 65%)",
  "radial-gradient(ellipse 90% 60% at 50% 100%, rgba(28,105,212,0.18), transparent 65%)",
];

function VehicleCard({
  vehicle,
  ariaHidden,
}: {
  vehicle: VehicleSummary;
  ariaHidden: boolean;
}) {
  const setSelectedVehicle = useExperienceStore((s) => s.setSelectedVehicle);
  const glow = CARD_GLOWS[vehicle.name.length % CARD_GLOWS.length];

  return (
    <li
      data-card
      aria-hidden={ariaHidden || undefined}
      className="w-[300px] shrink-0 select-none md:w-[380px]"
    >
      <div
        className="group flex h-[420px] flex-col justify-between rounded-2xl border border-white/[0.07] bg-carbon-900 p-8 transition-colors duration-300 hover:border-white/[0.16] md:h-[460px]"
        style={{ backgroundImage: glow }}
      >
        <div>
          <h3 className="display-tight text-4xl font-extrabold md:text-5xl">
            {vehicle.name}
          </h3>
          <p className="mt-2 font-mono text-sm text-frost-muted">
            {vehicle.variant}
          </p>
          <p className="mt-6 max-w-[24ch] text-lg leading-snug text-frost">
            {vehicle.tagline}
          </p>
        </div>

        <div>
          <dl className="flex gap-10 border-t hairline pt-6">
            <div>
              <dt className="text-xs text-frost-dim">Power</dt>
              <dd className="mt-1 font-mono text-xl text-frost">
                {vehicle.power} hp
              </dd>
            </div>
            <div>
              <dt className="text-xs text-frost-dim">0 to 100 km/h</dt>
              <dd className="mt-1 font-mono text-xl text-frost">
                {vehicle.acceleration.toFixed(1)} s
              </dd>
            </div>
          </dl>
          <button
            type="button"
            tabIndex={ariaHidden ? -1 : 0}
            className={cn(
              "mt-6 text-sm font-semibold text-accent-bright",
              "transition-colors duration-200 hover:text-frost",
            )}
            onClick={() => {
              setSelectedVehicle(vehicle.slug);
              scrollToTarget("#book");
            }}
          >
            {CTA.testDrive}
          </button>
        </div>
      </div>
    </li>
  );
}
