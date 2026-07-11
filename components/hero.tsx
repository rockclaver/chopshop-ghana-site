"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

import { DishImage } from "@/components/dish-image";
import { CTAButton } from "@/components/cta-button";
import { DISHES } from "@/lib/dishes";
import { EASE_OUT, staggerParent } from "@/lib/motion";

const heroDish = DISHES.find((d) => d.slug === "fried-rice-spicy-grilled-tilapia")!;

const headlineVariants = {
  hidden: { opacity: 0, y: 36 },
  show: { opacity: 1, y: 0, transition: { duration: 1, ease: EASE_OUT } },
};

const imageVariants = {
  hidden: { opacity: 0, scale: 0.92, y: 24 },
  show: { opacity: 1, scale: 1, y: 0, transition: { duration: 1.2, ease: EASE_OUT, delay: 0.25 } },
};

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, 130]);
  const parallaxScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  return (
    <section
      ref={heroRef}
      className="relative flex min-h-[100svh] flex-col overflow-hidden bg-espresso pt-28 sm:pt-32"
    >
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_78%_18%,rgba(232,163,61,0.22),transparent_65%)]"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_10%_85%,rgba(107,115,87,0.16),transparent_65%)]"
      />

      <motion.div
        initial="hidden"
        animate="show"
        variants={staggerParent(0.14, 0.1)}
        className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col items-center gap-14 px-5 pb-20 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:gap-8 lg:pb-24"
      >
        <div className="max-w-xl text-center lg:text-left">
          <motion.span
            variants={headlineVariants}
            className="mb-6 inline-block font-sans text-xs font-semibold uppercase tracking-[0.35em] text-amber"
          >
            ChopShop &middot; Accra, Ghana
          </motion.span>
          <motion.h1
            variants={headlineVariants}
            className="text-balance font-display text-5xl leading-[1.04] text-cream sm:text-6xl lg:text-7xl"
          >
            Ghanaian flavor,
            <br />
            elevated
          </motion.h1>
          <motion.p
            variants={headlineVariants}
            className="mx-auto mt-6 max-w-md text-balance text-lg leading-relaxed text-cream/65 lg:mx-0"
          >
            Fresh, bold, and made to satisfy — every single plate.
          </motion.p>
          <motion.div
            variants={headlineVariants}
            className="mt-9 flex flex-wrap items-center justify-center gap-4 lg:justify-start"
          >
            <CTAButton href="tel:+233302779009">Order Now</CTAButton>
            <CTAButton href="/menu" variant="outline">
              View Menu
            </CTAButton>
          </motion.div>
        </div>

        <motion.div
          variants={imageVariants}
          style={reduceMotion ? undefined : { y: parallaxY, scale: parallaxScale }}
          className="relative aspect-square w-full max-w-md shrink-0 lg:max-w-lg"
        >
          <div
            aria-hidden
            className="absolute -inset-10 rounded-full bg-amber/25 blur-[90px]"
          />
          <div className="relative h-full w-full overflow-hidden rounded-[2rem] border border-cream/10 shadow-[0_40px_100px_-30px_rgba(0,0,0,0.6)]">
            <DishImage
              src={heroDish.image}
              alt={heroDish.name}
              fill
              preload
              sizes="(min-width: 1024px) 40vw, 90vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-5 left-1/2 w-[85%] -translate-x-1/2 rounded-2xl border border-cream/10 bg-espresso/85 px-5 py-3.5 text-center backdrop-blur-md sm:left-auto sm:right-[-1.5rem] sm:w-64 sm:translate-x-0 sm:text-left">
            <p className="font-display text-base leading-snug text-cream">{heroDish.name}</p>
            <p className="mt-0.5 text-sm text-amber">₵{heroDish.price}</p>
          </div>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.8 }}
        className="relative mb-10 hidden w-fit items-center gap-2 self-center text-cream/40 sm:flex"
      >
        <span className="h-9 w-px bg-gradient-to-b from-cream/50 to-transparent" />
        <span className="font-sans text-[0.65rem] uppercase tracking-[0.3em]">Scroll</span>
      </motion.div>
    </section>
  );
}
