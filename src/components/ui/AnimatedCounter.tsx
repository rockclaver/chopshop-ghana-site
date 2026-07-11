"use client";

import { useEffect, useRef } from "react";
import { animate, motion, useInView, useMotionValue, useTransform } from "framer-motion";
import { useReducedMotionSafe } from "@/lib/use-reduced-motion-safe";

interface AnimatedCounterProps {
  value: number;
  suffix?: string;
  className?: string;
  /** Set false for values like a year that shouldn't get thousands separators. */
  grouped?: boolean;
}

export function AnimatedCounter({ value, suffix = "", className, grouped = true }: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px 0px" });
  // Hydration-safe: always seeds at 0 on server + first client paint, then
  // corrects in the effect below — see useReducedMotionSafe for why.
  const reduceMotion = useReducedMotionSafe();
  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) =>
    grouped ? Math.round(v).toLocaleString("en-US") : String(Math.round(v)),
  );

  useEffect(() => {
    if (!inView) return;
    if (reduceMotion) {
      count.set(value);
      return;
    }
    const controls = animate(count, value, { duration: 1.8, ease: [0.22, 1, 0.36, 1] });
    return () => controls.stop();
  }, [inView, value, reduceMotion, count]);

  return (
    <span ref={ref} className={className}>
      <motion.span>{rounded}</motion.span>
      {suffix}
    </span>
  );
}
