"use client";

import { ReactLenis } from "lenis/react";
import type { ReactNode } from "react";
import { useMountedReducedMotion } from "@/lib/use-mounted-reduced-motion";

/**
 * Wires up Lenis momentum scrolling for the whole app. Skipped entirely when
 * the user prefers reduced motion, falling back to native scroll behavior.
 */
export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const reduceMotion = useMountedReducedMotion();

  if (reduceMotion) {
    return <>{children}</>;
  }

  return (
    <ReactLenis
      root
      options={{
        duration: 1.1,
        easing: (t: number) => 1 - Math.pow(1 - t, 3),
        smoothWheel: true,
      }}
    >
      {children}
    </ReactLenis>
  );
}
