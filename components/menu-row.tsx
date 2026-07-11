"use client";

import { motion } from "framer-motion";

import type { Dish } from "@/lib/dishes";
import { formatPrice } from "@/lib/dishes";
import { DishImage } from "@/components/dish-image";
import { StaggerItem } from "@/components/reveal";
import { EASE_OUT, fadeUpSmall } from "@/lib/motion";

export function MenuRow({ dish }: { dish: Dish }) {
  return (
    <StaggerItem variants={fadeUpSmall}>
      <motion.div
        initial="rest"
        whileHover="hover"
        whileFocus="hover"
        animate="rest"
        className="flex items-start gap-5 border-b border-cream/10 py-6 last:border-0 sm:items-center"
      >
        <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl sm:h-24 sm:w-24">
          <motion.div
            className="absolute inset-0"
            variants={{ rest: { scale: 1 }, hover: { scale: 1.09 } }}
            transition={{ duration: 0.8, ease: EASE_OUT }}
          >
            <DishImage src={dish.image} alt={dish.name} fill sizes="96px" className="object-cover" />
          </motion.div>
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h3 className="font-display text-xl text-cream sm:text-2xl">{dish.name}</h3>
            <span className="shrink-0 font-sans text-base font-semibold text-amber">
              {formatPrice(dish.price)}
            </span>
          </div>
          <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-cream/55">{dish.description}</p>
        </div>
      </motion.div>
    </StaggerItem>
  );
}
