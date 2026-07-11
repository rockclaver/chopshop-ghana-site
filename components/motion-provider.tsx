"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";

/**
 * Global framer-motion config. `reducedMotion="user"` automatically
 * neutralizes transform-based animation (scale/x/y/rotate) for anyone with
 * prefers-reduced-motion set, across every motion component in the tree.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
