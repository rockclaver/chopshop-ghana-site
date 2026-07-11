"use client";

import { motion } from "framer-motion";

import type { Dish } from "@/lib/dishes";
import { formatPrice } from "@/lib/dishes";
import { DishImage } from "@/components/dish-image";
import { EASE_OUT } from "@/lib/motion";

interface DishCardProps {
  dish: Dish;
  className?: string;
  sizes?: string;
  imagePriority?: boolean;
  /** Ratio class for the image frame, e.g. "aspect-[4/5]". */
  aspect?: string;
}

/** Photo-forward card used in the Signature grid and Trending showcase. */
export function DishCard({
  dish,
  className,
  sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
  imagePriority = false,
  aspect = "aspect-[4/5]",
}: DishCardProps) {
  return (
    <motion.article
      className={`group flex h-full flex-col ${className ?? ""}`}
      initial="rest"
      whileHover="hover"
      whileFocus="hover"
      animate="rest"
    >
      <div className={`relative overflow-hidden rounded-[1.25rem] ${aspect} bg-espresso-2`}>
        <motion.div
          className="absolute inset-0"
          variants={{ rest: { scale: 1 }, hover: { scale: 1.08 } }}
          transition={{ duration: 1.1, ease: EASE_OUT }}
        >
          <DishImage
            src={dish.image}
            alt={dish.name}
            fill
            sizes={sizes}
            preload={imagePriority}
            className="object-cover"
          />
        </motion.div>
        <motion.div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-espresso/70 via-transparent to-transparent"
          variants={{ rest: { opacity: 0 }, hover: { opacity: 1 } }}
          transition={{ duration: 0.5 }}
        />
        <span className="absolute right-3 top-3 rounded-full bg-espresso/80 px-3 py-1 font-sans text-xs font-semibold tracking-wide text-cream backdrop-blur-sm">
          {formatPrice(dish.price)}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-1.5 pt-4">
        <h3 className="font-display text-lg leading-snug text-cream md:text-xl">{dish.name}</h3>
        <p className="text-sm leading-relaxed text-cream/60">{dish.description}</p>
      </div>
    </motion.article>
  );
}
