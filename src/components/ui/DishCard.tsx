"use client";

import { motion } from "framer-motion";
import { RemoteImage } from "@/components/ui/RemoteImage";
import { RevealItem } from "@/components/ui/Reveal";
import { formatPrice, type Dish } from "@/data/menu";
import { cn } from "@/lib/utils";

/**
 * Editorial dish card: image with hover zoom + lift, name, description, price.
 * Sizes prop controls the fixed image aspect for grid layouts vs. the taller
 * "feature" ratio used for the hero-adjacent signature item.
 */
export function DishCard({
  dish,
  className,
  imageAspect = "aspect-[4/5]",
  priority = false,
}: {
  dish: Dish;
  className?: string;
  imageAspect?: string;
  priority?: boolean;
}) {
  return (
    <RevealItem className={cn("group", className)}>
      <motion.div
        whileHover={{ y: -6 }}
        transition={{ type: "spring", stiffness: 300, damping: 24 }}
        className="flex h-full flex-col overflow-hidden rounded-2xl border border-cream/10 bg-espresso-light"
      >
        <div className={cn("relative w-full overflow-hidden", imageAspect)}>
          {dish.image ? (
            <RemoteImage
              src={dish.image}
              alt={dish.name}
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              preload={priority}
              className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-olive/40 via-espresso to-espresso-light text-cream/40">
              <span className="font-display text-2xl">ChopShop</span>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-espresso/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        </div>
        <div className="flex flex-1 flex-col gap-2 p-5">
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-display text-lg leading-tight text-cream">{dish.name}</h3>
            <span className="shrink-0 font-display text-lg text-amber">
              {formatPrice(dish.price)}
            </span>
          </div>
          <p className="text-sm leading-relaxed text-cream/60">{dish.description}</p>
        </div>
      </motion.div>
    </RevealItem>
  );
}
