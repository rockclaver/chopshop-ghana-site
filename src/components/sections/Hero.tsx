"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { RemoteImage } from "@/components/ui/RemoteImage";
import { Button } from "@/components/ui/Button";
import { signatureDishes } from "@/data/menu";
import { siteConfig } from "@/data/site";
import { useMountedReducedMotion } from "@/lib/use-mounted-reduced-motion";

const heroDish = signatureDishes[1]; // Fried Rice & Spicy Grilled Tilapia — the hero shot.

const EASE = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useMountedReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [0, 140]);
  const contentY = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [0, -60]);

  return (
    <section
      ref={ref}
      className="grain relative flex min-h-[100svh] items-center overflow-hidden bg-espresso pt-28"
    >
      {/* Amber glow field behind the hero imagery */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-1/4 top-1/4 h-[38rem] w-[38rem] rounded-full bg-amber/25 blur-[140px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-1/3 bottom-0 h-[28rem] w-[28rem] rounded-full bg-chili/10 blur-[140px]"
      />

      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-16 px-6 py-16 sm:px-8 lg:grid-cols-2 lg:gap-8">
        <motion.div
          style={{ y: contentY }}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.1 }}
          className="flex flex-col items-start gap-7"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.35em] text-amber">
            Accra&apos;s modern chop shop
          </span>
          <h1 className="font-display text-balance text-5xl leading-[1.02] text-cream sm:text-6xl md:text-7xl">
            Ghanaian flavor,
            <br />
            elevated
          </h1>
          <p className="max-w-md text-lg leading-relaxed text-cream/70">
            {siteConfig.description}
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Button href={siteConfig.orderHref}>Order Now</Button>
            <Button href="/menu" variant="outline">
              View Menu
            </Button>
          </div>
        </motion.div>

        <motion.div
          style={{ y: imageY }}
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, ease: EASE, delay: 0.25 }}
          className="relative mx-auto aspect-[4/5] w-full max-w-md"
        >
          <div className="absolute inset-6 rounded-[2rem] bg-amber/20 blur-2xl" aria-hidden />
          <div className="relative h-full w-full overflow-hidden rounded-[2rem] border border-cream/10 shadow-2xl shadow-black/50">
            <RemoteImage
              src={heroDish.image!}
              alt={heroDish.name}
              fill
              loading="eager"
              fetchPriority="high"
              sizes="(min-width: 1024px) 480px, 90vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -left-6 rounded-2xl border border-cream/10 bg-espresso-light/95 px-5 py-4 shadow-xl backdrop-blur">
            <p className="font-display text-lg text-cream">{heroDish.name}</p>
            <p className="text-sm text-amber">₵{heroDish.price}</p>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-cream/50 sm:flex"
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <span className="h-8 w-px bg-gradient-to-b from-cream/60 to-transparent" />
      </motion.div>
    </section>
  );
}
