"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { EASE_PREMIUM } from "@/lib/motion";

type Variant = "primary" | "secondary" | "ghost";

interface ButtonProps {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  external?: boolean;
}

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-amber text-espresso-950 hover:bg-amber-soft shadow-[0_8px_30px_-8px_rgba(232,163,61,0.55)]",
  secondary:
    "border border-cream/25 text-cream hover:border-cream/60 hover:bg-cream/5",
  ghost: "text-cream hover:text-amber",
};

export function Button({ href, children, variant = "primary", className, external }: ButtonProps) {
  const isNativeAnchor =
    href.startsWith("tel:") || href.startsWith("mailto:") || (external && href.startsWith("http"));

  const content = (
    <motion.span
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      transition={{ duration: 0.35, ease: EASE_PREMIUM }}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium tracking-wide transition-colors duration-300",
        variantClasses[variant],
        className,
      )}
    >
      {children}
    </motion.span>
  );

  if (isNativeAnchor) {
    return (
      <a href={href} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined}>
        {content}
      </a>
    );
  }

  return <Link href={href}>{content}</Link>;
}
