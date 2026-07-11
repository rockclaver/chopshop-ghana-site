"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { FoodImage } from "@/components/ui/FoodImage";
import { GrainOverlay } from "@/components/ui/GrainOverlay";
import { Button } from "@/components/ui/Button";
import { SIGNATURE_DISHES } from "@/data/menu";
import { SITE } from "@/data/site";
import { EASE_PREMIUM, staggerContainer } from "@/lib/motion";

const showcase = SIGNATURE_DISHES;

export function Hero() {
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (reduceMotion) return;
    const id = setInterval(() => setActive((i) => (i + 1) % showcase.length), 4800);
    return () => clearInterval(id);
  }, [reduceMotion]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const parallaxOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.2]);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-espresso-950 pt-28 pb-20 sm:pt-32"
    >
      {/* Ambient glow */}
      <div className="pointer-events-none absolute -right-40 top-10 h-[32rem] w-[32rem] rounded-full bg-amber/20 blur-[120px]" />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-chili/10 blur-[110px]" />
      <GrainOverlay />

      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-16 px-6 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
        <motion.div
          initial="hidden"
          animate="show"
          variants={staggerContainer(0.14, 0.1)}
        >
          <motion.p
            variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE_PREMIUM } } }}
            className="mb-5 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.35em] text-amber"
          >
            <span className="h-px w-8 bg-amber/60" />
            ChopShop Ghana &middot; Since {SITE.founded.date.slice(0, 4)}
          </motion.p>

          <motion.h1
            variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE_PREMIUM } } }}
            className="text-balance font-display text-5xl italic leading-[1.05] text-cream sm:text-6xl lg:text-7xl"
          >
            Every bite,
            <br />
            <span className="text-amber">made to satisfy.</span>
          </motion.h1>

          <motion.p
            variants={{ hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE_PREMIUM } } }}
            className="mt-6 max-w-md text-lg leading-relaxed text-cream/65"
          >
            {SITE.taglines.secondary} Fresh, fearless Ghanaian cooking from an Accra kitchen we
            have run with pride since {SITE.founded.display}.
          </motion.p>

          <motion.div
            variants={{ hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE_PREMIUM } } }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Button href={SITE.contact.phoneHref} variant="primary">
              Order Now
            </Button>
            <Button href="/menu" variant="secondary">
              View Menu
            </Button>
          </motion.div>

          <motion.div
            variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.8, delay: 0.2 } } }}
            className="mt-14 flex items-center gap-2"
          >
            {showcase.map((dish, i) => (
              <button
                key={dish.slug}
                type="button"
                onClick={() => setActive(i)}
                aria-label={`Show ${dish.name}`}
                aria-current={i === active}
                className="group py-2"
              >
                <span
                  className={`block h-1 rounded-full transition-all duration-500 ${
                    i === active ? "w-8 bg-amber" : "w-3 bg-cream/25 group-hover:bg-cream/50"
                  }`}
                />
              </button>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          style={{ y: parallaxY, opacity: parallaxOpacity }}
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: EASE_PREMIUM, delay: 0.15 }}
          className="relative mx-auto aspect-[4/5] w-full max-w-md"
        >
          <div className="pointer-events-none absolute -inset-6 rounded-[2.5rem] bg-gradient-to-br from-amber/25 via-transparent to-chili/10 blur-2xl" />
          <div className="relative h-full w-full overflow-hidden rounded-[2rem] border border-cream/10 shadow-[0_40px_90px_-30px_rgba(0,0,0,0.7)]">
            <AnimatePresence mode="sync">
              <motion.div
                key={showcase[active].slug}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reduceMotion ? 0.15 : 0.9, ease: EASE_PREMIUM }}
                className="absolute inset-0"
              >
                <FoodImage
                  src={showcase[active].image}
                  alt={showcase[active].name}
                  fill
                  preload={active === 0}
                  sizes="(min-width: 1024px) 480px, 90vw"
                  className="object-cover"
                  wrapperClassName="absolute inset-0"
                />
              </motion.div>
            </AnimatePresence>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-espresso-950/95 via-espresso-950/10 to-transparent p-6 pt-16">
              <p className="font-display text-xl italic text-cream text-balance">
                {showcase[active].name}
              </p>
              {showcase[active].price !== undefined && (
                <p className="mt-1 text-amber">₵{showcase[active].price}</p>
              )}
            </div>
          </div>
        </motion.div>
      </div>

      <Link
        href="#signature"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-cream/40 sm:flex"
      >
        Scroll
        <span className="h-8 w-px bg-gradient-to-b from-cream/50 to-transparent" />
      </Link>
    </section>
  );
}
