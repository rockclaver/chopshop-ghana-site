"use client";

import { animate, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useMountedReducedMotion } from "@/lib/use-mounted-reduced-motion";

/**
 * Counts up to `value` once scrolled into view. `setDisplay` is only ever
 * invoked from `animate()`'s `onUpdate` callback (framer-motion's own tween
 * loop, an external system) — never synchronously in the effect body — so a
 * reduced-motion visitor still gets a single, instant `onUpdate(value)` call
 * (via `duration: 0`) instead of a special-cased direct `setState`.
 */
export function AnimatedCounter({
  value,
  suffix = "",
  prefix = "",
  duration = 1.8,
}: {
  value: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduceMotion = useMountedReducedMotion();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: reduceMotion ? 0 : duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: setDisplay,
    });
    return () => controls.stop();
  }, [inView, reduceMotion, value, duration]);

  return (
    <span ref={ref}>
      {prefix}
      {Math.round(display).toLocaleString()}
      {suffix}
    </span>
  );
}
