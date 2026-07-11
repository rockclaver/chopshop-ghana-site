"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

import { CATEGORIES, formatPrice, getTrendingDishes, type Category } from "@/lib/dishes";
import { DishImage } from "@/components/dish-image";
import { EASE_OUT } from "@/lib/motion";

const TRENDING = getTrendingDishes();
const TABS: { id: Category | "all"; label: string }[] = [
  { id: "all", label: "All" },
  ...CATEGORIES.map((c) => ({ id: c.id, label: c.label })),
];

export function TrendingTabs() {
  const [active, setActive] = useState<(typeof TABS)[number]["id"]>("all");
  const dishes = active === "all" ? TRENDING : TRENDING.filter((d) => d.category === active);

  return (
    <div>
      <div className="flex flex-wrap gap-x-2 gap-y-3 border-b border-cream/10 pb-1">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActive(tab.id)}
            className={`relative px-4 py-2.5 font-sans text-sm font-medium transition-colors ${
              active === tab.id ? "text-amber" : "text-cream/55 hover:text-cream"
            }`}
          >
            {tab.label}
            {active === tab.id ? (
              <motion.span
                layoutId="trending-tab-underline"
                className="absolute inset-x-3 -bottom-px h-0.5 rounded-full bg-amber"
                transition={{ duration: 0.4, ease: EASE_OUT }}
              />
            ) : null}
          </button>
        ))}
      </div>

      <div className="mt-10 min-h-[220px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.4, ease: EASE_OUT }}
          >
            {dishes.length > 0 ? (
              <ul className="divide-y divide-cream/10">
                {dishes.map((dish) => (
                  <li key={dish.slug} className="flex items-center gap-4 py-4 sm:gap-5">
                    <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl sm:h-20 sm:w-20">
                      <DishImage src={dish.image} alt={dish.name} fill sizes="80px" className="object-cover" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="truncate font-display text-lg text-cream sm:text-xl">{dish.name}</h3>
                      <p className="mt-1 line-clamp-1 text-sm text-cream/55">{dish.description}</p>
                    </div>
                    <span className="shrink-0 font-sans text-base font-semibold text-amber sm:text-lg">
                      {formatPrice(dish.price)}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="flex flex-col items-start gap-3 rounded-2xl border border-dashed border-cream/15 px-6 py-10">
                <p className="text-sm text-cream/55">
                  Nothing trending in this category just yet — but it&apos;s all on the full menu.
                </p>
                <a href="/menu" className="text-sm font-semibold text-amber underline-offset-4 hover:underline">
                  View the full menu →
                </a>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
