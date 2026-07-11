"use client";

import { motion, type HTMLMotionProps, type Variants } from "framer-motion";
import { EASE_PREMIUM, staggerContainer, viewportOnce } from "@/lib/motion";

type RevealGroupProps = HTMLMotionProps<"div"> & {
  stagger?: number;
  delayChildren?: number;
};

/**
 * Staggered scroll-reveal container — pair with <RevealItem> children.
 *
 * Renders identical output on server and client (see `Reveal` for why that
 * matters). Reduced-motion users get the transform stripped by the app-wide
 * `<MotionConfig reducedMotion="user">`; the opacity stagger still plays.
 */
export function RevealGroup({
  children,
  stagger = 0.1,
  delayChildren = 0,
  viewport,
  ...rest
}: RevealGroupProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ ...viewportOnce, ...viewport }}
      variants={staggerContainer(stagger, delayChildren)}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

const itemFadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE_PREMIUM } },
};

export function RevealItem({ children, ...rest }: HTMLMotionProps<"div">) {
  return (
    <motion.div variants={itemFadeUp} {...rest}>
      {children}
    </motion.div>
  );
}
