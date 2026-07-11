"use client";

import { FoodImage } from "./FoodImage";
import { cn } from "@/lib/cn";
import { useReducedMotionSafe } from "@/lib/use-reduced-motion-safe";

interface MarqueeProps {
  images: string[];
  className?: string;
}

/** Auto-scrolling gallery strip, pauses on hover/focus. Static, scrollable row under reduced motion. */
export function Marquee({ images, className }: MarqueeProps) {
  // Hydration-safe: renders the animated (non-reduced) markup on server and
  // first client paint, then corrects — see useReducedMotionSafe.
  const reduceMotion = useReducedMotionSafe();
  const track = reduceMotion ? images : [...images, ...images];

  return (
    <div
      className={cn(
        "group/marquee relative overflow-hidden",
        reduceMotion && "overflow-x-auto",
        className,
      )}
    >
      <div
        className={cn(
          "flex w-max gap-4 pr-4",
          !reduceMotion &&
            "animate-marquee group-hover/marquee:[animation-play-state:paused] group-focus-within/marquee:[animation-play-state:paused]",
        )}
      >
        {track.map((src, i) => (
          <div
            key={`${src}-${i}`}
            className="relative h-56 w-72 shrink-0 overflow-hidden rounded-xl border border-cream/10 bg-espresso-800 sm:h-64 sm:w-80"
            aria-hidden={i >= images.length}
          >
            <FoodImage
              src={src}
              alt={i < images.length ? "A ChopShop signature plate" : ""}
              fill
              sizes="320px"
              className="object-cover"
              wrapperClassName="absolute inset-0"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
