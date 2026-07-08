"use client";

import { Button } from "@/components/ui/button";
import { Counter } from "@/animations/counter";
import { scrollToTarget } from "@/hooks/use-lenis";
import { FEATURED_VEHICLE } from "@/constants/vehicles";
import { CTA } from "@/constants/site";

/**
 * The journey without WebGL: served when the device cannot run the
 * canvas or the visitor prefers reduced motion. Same story, same
 * typography, told in calm, static light.
 */
export function StaticJourney() {
  return (
    <div>
      {/* Opening shot */}
      <section className="relative flex min-h-[100dvh] flex-col justify-end overflow-hidden">
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            backgroundImage: [
              "radial-gradient(ellipse 75% 50% at 50% 70%, rgba(28,105,212,0.16), transparent 70%)",
              "radial-gradient(ellipse 40% 25% at 30% 20%, rgba(223,241,255,0.05), transparent 70%)",
            ].join(", "),
          }}
        />
        <div className="relative mx-auto w-full max-w-[1400px] px-6 pb-[12vh] md:px-12">
          <h1 className="display-tight max-w-3xl text-5xl font-extrabold md:text-7xl">
            Sheer driving
            <br />
            pleasure.
          </h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-frost-muted md:text-lg">
            The BMW showroom, reimagined as one continuous drive through light,
            motion and precision.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Button size="lg" onClick={() => scrollToTarget("#range")}>
              {CTA.range}
            </Button>
            <Button size="lg" variant="ghost" onClick={() => scrollToTarget("#book")}>
              {CTA.testDrive}
            </Button>
          </div>
        </div>
      </section>

      {/* Performance, condensed */}
      <section className="border-t hairline">
        <div className="mx-auto max-w-[1400px] px-6 py-24 md:px-12">
          <h2 className="display-tight text-4xl font-bold md:text-5xl">
            Precision, measured.
          </h2>
          <div className="mt-12 flex flex-wrap gap-x-14 gap-y-8">
            <div className="flex flex-col gap-1">
              <span className="font-mono text-5xl font-medium">
                <Counter value={FEATURED_VEHICLE.power} />
              </span>
              <span className="text-sm text-frost-muted">hp</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-mono text-5xl font-medium">
                <Counter value={FEATURED_VEHICLE.acceleration} decimals={1} />
              </span>
              <span className="text-sm text-frost-muted">s to 100 km/h</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-mono text-5xl font-medium">
                <Counter value={FEATURED_VEHICLE.torque} />
              </span>
              <span className="text-sm text-frost-muted">Nm</span>
            </div>
          </div>
          <p className="mt-8 text-sm text-frost-dim">
            Figures for the {FEATURED_VEHICLE.name} {FEATURED_VEHICLE.variant}.
          </p>
        </div>
      </section>
    </div>
  );
}
