"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { DishCard } from "@/components/ui/DishCard";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { CATEGORIES, dishesByCategory, type Category } from "@/data/menu";
import { EASE_PREMIUM } from "@/lib/motion";
import { cn } from "@/lib/cn";

export function MenuPreview() {
  const [active, setActive] = useState<Category>("Rice");
  const dishes = dishesByCategory(active).slice(0, 6);

  return (
    <section id="menu-preview" className="relative bg-espresso-950 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <Reveal className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-medium uppercase tracking-[0.35em] text-amber">Full Menu</p>
            <h2 className="mt-4 text-balance font-display text-4xl italic leading-tight text-cream sm:text-5xl">
              What&rsquo;s trending right now
            </h2>
          </div>
          <Button href="/menu" variant="secondary">
            View Full Menu
          </Button>
        </Reveal>

        <div className="mt-10 flex flex-wrap gap-2" role="tablist" aria-label="Menu categories">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={active === category}
              onClick={() => setActive(category)}
              className={cn(
                "relative rounded-full px-5 py-2.5 text-sm font-medium tracking-wide transition-colors duration-300",
                active === category ? "text-espresso-950" : "text-cream/65 hover:text-cream",
              )}
            >
              {active === category && (
                <motion.span
                  layoutId="menu-tab-pill"
                  transition={{ duration: 0.45, ease: EASE_PREMIUM }}
                  className="absolute inset-0 rounded-full bg-amber"
                />
              )}
              <span className="relative">{category}</span>
            </button>
          ))}
        </div>

        <div className="relative mt-10 min-h-[420px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.4, ease: EASE_PREMIUM }}
              className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
            >
              {dishes.map((dish) => (
                <DishCard key={dish.slug} dish={dish} />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
