"use client";

import { motion, useAnimationFrame, useMotionValue, useReducedMotion } from "framer-motion";
import { useRef, useState } from "react";

import { DishImage } from "@/components/dish-image";
import { getMarqueeItems } from "@/lib/dishes";

const ITEMS = getMarqueeItems();
const SPEED_PX_PER_SEC = 46;

export function Marquee() {
  const reduceMotion = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const [hovered, setHovered] = useState(false);

  useAnimationFrame((_, delta) => {
    if (reduceMotion || hovered) return;
    const trackWidth = trackRef.current?.scrollWidth ? trackRef.current.scrollWidth / 2 : 0;
    if (!trackWidth) return;
    let next = x.get() - (SPEED_PX_PER_SEC * delta) / 1000;
    if (next <= -trackWidth) next += trackWidth;
    x.set(next);
  });

  if (reduceMotion) {
    return (
      <div className="border-y border-cream/10 bg-espresso-2 py-10">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-4 px-5 sm:grid-cols-3 sm:px-8 lg:grid-cols-4">
          {ITEMS.map((item) => (
            <div key={item.image} className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <DishImage src={item.image} alt={item.name} fill sizes="25vw" className="object-cover" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-espresso/85 to-transparent p-3">
                <p className="font-sans text-xs font-medium text-cream/90">{item.name}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      className="relative overflow-hidden border-y border-cream/10 bg-espresso-2 py-6"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-espresso-2 to-transparent sm:w-32" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-espresso-2 to-transparent sm:w-32" />

      <motion.div ref={trackRef} className="flex w-max gap-4" style={{ x }}>
        {[...ITEMS, ...ITEMS].map((item, i) => (
          <div
            key={`${item.image}-${i}`}
            className="relative h-40 w-56 shrink-0 overflow-hidden rounded-2xl sm:h-48 sm:w-64"
          >
            <DishImage src={item.image} alt={item.name} fill sizes="256px" className="object-cover" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-espresso/85 to-transparent p-3">
              <p className="font-sans text-xs font-medium text-cream/90">{item.name}</p>
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
