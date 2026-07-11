"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";
import { SmoothScroll } from "./SmoothScroll";

/**
 * Single client boundary for all motion setup: Lenis momentum scroll plus a
 * blanket `reducedMotion="user"` config so every transform-based Framer
 * Motion animation (scale/x/y/rotate) auto-disables for users who prefer
 * reduced motion, while opacity fades still play.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll>{children}</SmoothScroll>
    </MotionConfig>
  );
}
