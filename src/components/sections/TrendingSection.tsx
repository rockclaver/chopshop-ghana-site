"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import { RemoteImage } from "@/components/ui/RemoteImage";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CATEGORY_LABELS, formatPrice, homeTrendingDishes, type MenuCategory } from "@/data/menu";
import { categoryTabs } from "@/data/site";
import { cn } from "@/lib/utils";

type TabKey = (typeof categoryTabs)[number]["key"];

export function TrendingSection() {
  const [active, setActive] = useState<TabKey>("all");

  const filtered = useMemo(() => {
    if (active === "all") return homeTrendingDishes;
    return homeTrendingDishes.filter((dish) => dish.category === (active as MenuCategory));
  }, [active]);

  return (
    <section className="relative bg-espresso py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="mb-12 flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            kicker="Trending now"
            title="What Accra is ordering this week"
            className="mb-0"
          />

          <Reveal className="flex flex-wrap gap-2">
            {categoryTabs.map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActive(tab.key)}
                className={cn(
                  "rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-wide transition-colors duration-300",
                  active === tab.key
                    ? "border-amber bg-amber text-espresso"
                    : "border-cream/15 text-cream/60 hover:border-cream/40 hover:text-cream",
                )}
              >
                {tab.label}
              </button>
            ))}
          </Reveal>
        </div>

        <AnimatePresence mode="wait">
          <motion.ul
            key={active}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 gap-3 sm:grid-cols-2"
          >
            {filtered.map((dish) => (
              <li
                key={dish.slug}
                className="group flex items-center gap-4 rounded-xl border border-cream/10 bg-espresso-light/60 p-3 transition-colors duration-300 hover:border-amber/40"
              >
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg">
                  {dish.image ? (
                    <RemoteImage
                      src={dish.image}
                      alt={dish.name}
                      fill
                      sizes="64px"
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-olive/30 text-[10px] text-cream/50">
                      {CATEGORY_LABELS[dish.category]}
                    </div>
                  )}
                </div>
                <div className="flex flex-1 items-center justify-between gap-3">
                  <div>
                    <p className="font-display text-base leading-tight text-cream">{dish.name}</p>
                    <p className="text-xs uppercase tracking-wide text-cream/40">
                      {CATEGORY_LABELS[dish.category]}
                    </p>
                  </div>
                  <span className="shrink-0 font-display text-lg text-amber">
                    {formatPrice(dish.price)}
                  </span>
                </div>
              </li>
            ))}
          </motion.ul>
        </AnimatePresence>
      </div>
    </section>
  );
}
