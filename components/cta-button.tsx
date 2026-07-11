"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { ReactNode } from "react";

const MotionLink = motion.create(Link);

interface CTAButtonProps {
  href: string;
  children: ReactNode;
  variant?: "solid" | "outline" | "ghost";
  className?: string;
  onClick?: () => void;
}

const base =
  "relative inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 font-sans text-sm font-semibold tracking-wide transition-colors duration-300";

const variants: Record<NonNullable<CTAButtonProps["variant"]>, string> = {
  solid: "bg-amber text-espresso hover:bg-amber/90",
  outline: "border border-cream/35 text-cream hover:border-cream/70",
  ghost: "text-cream hover:text-amber",
};

/** Shared call-to-action button with a spring press/hover micro-interaction. */
export function CTAButton({ href, children, variant = "solid", className, onClick }: CTAButtonProps) {
  const isExternal = href.startsWith("tel:") || href.startsWith("mailto:") || href.startsWith("http");
  const motionProps = {
    className: `${base} ${variants[variant]} ${className ?? ""}`,
    whileHover: { scale: 1.035, y: -2 },
    whileTap: { scale: 0.96, y: 0 },
    transition: { type: "spring" as const, stiffness: 420, damping: 24 },
  };

  if (isExternal) {
    return (
      <motion.a href={href} onClick={onClick} {...motionProps}>
        {children}
      </motion.a>
    );
  }

  return (
    <MotionLink href={href} onClick={onClick} prefetch={false} {...motionProps}>
      {children}
    </MotionLink>
  );
}
