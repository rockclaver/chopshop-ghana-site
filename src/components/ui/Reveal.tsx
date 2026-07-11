"use client";

import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useMountedReducedMotion } from "@/lib/use-mounted-reduced-motion";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * `hidden` must stay identical between server and client so the first paint
 * never depends on a media query (see use-mounted-reduced-motion.ts). Only
 * the `visible` transition is gated: reduced-motion still reveals content
 * on scroll (nothing is hidden from those users), it just arrives instantly
 * instead of sliding/fading in — and that transition only ever applies
 * post-mount, via whileInView, so it can't cause a hydration mismatch.
 */
function buildVariants(reduceMotion: boolean): { parent: Variants; child: Variants } {
  return {
    parent: {
      hidden: {},
      visible: {
        transition: reduceMotion
          ? { staggerChildren: 0, delayChildren: 0 }
          : { staggerChildren: 0.12, delayChildren: 0.04 },
      },
    },
    child: {
      hidden: { opacity: 0, y: 28 },
      visible: {
        opacity: 1,
        y: 0,
        transition: reduceMotion ? { duration: 0 } : { duration: 0.8, ease: EASE },
      },
    },
  };
}

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** When true, wraps in a stagger parent so RevealItem children animate in sequence. */
  group?: boolean;
  as?: "div" | "section";
  amount?: number;
  once?: boolean;
}

/** Scroll-triggered reveal. Use `group` + <RevealItem> children for staggered lists. */
export function Reveal({
  children,
  className,
  group = false,
  as = "div",
  amount = 0.2,
  once = true,
}: RevealProps) {
  const Component = motion[as];
  const reduceMotion = useMountedReducedMotion();
  const { parent, child } = buildVariants(reduceMotion);
  return (
    <Component
      className={cn(className)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount }}
      variants={group ? parent : child}
    >
      {children}
    </Component>
  );
}

export function RevealItem({
  children,
  className,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "span" | "li" | "h1" | "h2" | "h3" | "p";
}) {
  const Component = motion[as];
  const reduceMotion = useMountedReducedMotion();
  const { child } = buildVariants(reduceMotion);
  return (
    <Component className={cn(className)} variants={child}>
      {children}
    </Component>
  );
}
