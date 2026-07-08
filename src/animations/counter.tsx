"use client";

import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { formatFigure } from "@/lib/utils";

interface CounterProps {
  value: number;
  decimals?: number;
  duration?: number;
  className?: string;
}

/**
 * Telemetry counter: rolls from 0 to its value when it enters the
 * viewport, writing straight to the DOM node (no re-renders).
 */
export function Counter({
  value,
  decimals = 0,
  duration = 1.6,
  className,
}: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!ref.current) return;
    if (!inView) return;
    if (reduce) {
      ref.current.textContent = formatFigure(value, decimals);
      return;
    }
    const controls = animate(0, value, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => {
        if (ref.current) {
          ref.current.textContent = formatFigure(latest, decimals);
        }
      },
    });
    return () => controls.stop();
  }, [inView, value, decimals, duration, reduce]);

  return (
    <span ref={ref} className={className}>
      {formatFigure(0, decimals)}
    </span>
  );
}
