"use client";

import { useEffect, type ReactNode } from "react";
import Lenis from "lenis";

/**
 * Lenis smooth scrolling. One instance for the whole app, exposed via
 * scrollToTarget so navigation and CTAs share the same easing.
 * Reduced-motion users keep native scrolling untouched.
 */
let lenisInstance: Lenis | null = null;

export function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const lenis = new Lenis({
      lerp: 0.09,
      smoothWheel: true,
      wheelMultiplier: 0.95,
    });
    lenisInstance = lenis;

    let frame: number;
    function raf(time: number) {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    }
    frame = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
      lenisInstance = null;
    };
  }, []);

  return <>{children}</>;
}

/** Scroll to a CSS selector or an absolute pixel offset. */
export function scrollToTarget(target: string | number) {
  if (typeof target === "string") {
    const el = document.querySelector<HTMLElement>(target);
    if (!el) return;
    if (lenisInstance) {
      lenisInstance.scrollTo(el, { duration: 1.6 });
    } else {
      el.scrollIntoView({ behavior: "smooth" });
    }
    return;
  }
  if (lenisInstance) {
    lenisInstance.scrollTo(target, { duration: 1.6 });
  } else {
    window.scrollTo({ top: target, behavior: "smooth" });
  }
}
