"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { ReactNode } from "react";

const MotionLink = motion.create(Link);

/** Text link with an animated underline sweep on hover/focus. */
export function NavLink({
  href,
  children,
  className,
  onClick,
}: {
  href: string;
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}) {
  return (
    <MotionLink
      href={href}
      onClick={onClick}
      className={`relative inline-block w-fit py-1 ${className ?? ""}`}
      initial="rest"
      whileHover="hover"
      whileFocus="hover"
      animate="rest"
    >
      {children}
      <motion.span
        aria-hidden
        className="absolute inset-x-0 -bottom-0.5 h-px origin-left bg-current"
        variants={{ rest: { scaleX: 0 }, hover: { scaleX: 1 } }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      />
    </MotionLink>
  );
}
