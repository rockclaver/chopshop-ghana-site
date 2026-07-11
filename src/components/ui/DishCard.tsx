"use client";

import { motion } from "framer-motion";
import { FoodImage } from "./FoodImage";
import { EASE_PREMIUM } from "@/lib/motion";
import { cn } from "@/lib/cn";
import type { Dish } from "@/data/menu";

interface DishCardProps {
  dish: Dish;
  className?: string;
  /** Sizes attribute passed straight to next/image. */
  sizes?: string;
  preload?: boolean;
  /** "feature" fills the card height (for asymmetric editorial grids) instead of a fixed 4:3 crop. */
  variant?: "default" | "feature";
}

export function DishCard({
  dish,
  className,
  sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
  preload,
  variant = "default",
}: DishCardProps) {
  return (
    <motion.article
      whileHover={{ y: -8 }}
      transition={{ duration: 0.45, ease: EASE_PREMIUM }}
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-2xl border border-cream/10 bg-espresso-900",
        variant === "feature" && "h-full",
        className,
      )}
    >
      <div
        className={cn(
          "relative w-full overflow-hidden bg-espresso-800",
          variant === "feature" ? "min-h-[280px] flex-1" : "aspect-[4/3]",
        )}
      >
        <FoodImage
          src={dish.image}
          alt={dish.name}
          fill
          preload={preload}
          sizes={sizes}
          className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
          wrapperClassName="absolute inset-0"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-espresso-950/90 via-espresso-950/0 to-transparent" />
        {dish.trending && (
          <span className="absolute left-3 top-3 rounded-full bg-chili/90 px-3 py-1 text-[10px] font-medium uppercase tracking-widest text-cream">
            Trending
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-2 p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-lg leading-snug text-cream text-balance">{dish.name}</h3>
          {dish.price !== undefined && (
            <span className="shrink-0 font-display text-lg text-amber">₵{dish.price}</span>
          )}
        </div>
        <p className="text-sm leading-relaxed text-cream/55">{dish.description}</p>
        <span className="mt-auto pt-2 text-[11px] uppercase tracking-[0.25em] text-sage">
          {dish.category}
        </span>
      </div>
    </motion.article>
  );
}
