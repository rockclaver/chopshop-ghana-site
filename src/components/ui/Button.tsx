"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ButtonProps {
  href: string;
  children: ReactNode;
  variant?: "solid" | "outline";
  className?: string;
}

const base =
  "inline-flex items-center justify-center rounded-full px-7 py-3.5 text-sm font-semibold tracking-wide transition-colors duration-300";

const variants: Record<NonNullable<ButtonProps["variant"]>, string> = {
  solid: "bg-amber text-espresso hover:bg-cream",
  outline: "border border-cream/40 text-cream hover:border-cream",
};

export function Button({ href, children, variant = "solid", className }: ButtonProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 400, damping: 22 }}
      className="inline-block"
    >
      <Link href={href} className={cn(base, variants[variant], className)}>
        {children}
      </Link>
    </motion.div>
  );
}
