"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import { EASE_PREMIUM, viewportOnce } from "@/lib/motion";

type RevealProps = HTMLMotionProps<"div"> & {
  /** Vertical travel distance in px before settling. */
  distance?: number;
  delay?: number;
  duration?: number;
};

/**
 * Scroll-triggered fade + rise, once per element.
 *
 * Always renders the same `initial`/`whileInView` values on server and
 * client — required for hydration safety, since Framer Motion applies
 * `initial` as inline style during SSR. Reduced-motion users are handled by
 * the app-wide `<MotionConfig reducedMotion="user">`, which transparently
 * strips the transform (the `y` rise) from the animation at run time while
 * still allowing the opacity fade.
 */
export function Reveal({
  children,
  distance = 28,
  delay = 0,
  duration = 0.7,
  viewport,
  ...rest
}: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: distance }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ ...viewportOnce, ...viewport }}
      transition={{ duration, delay, ease: EASE_PREMIUM }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
