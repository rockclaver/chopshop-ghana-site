import { Reveal } from "@/components/reveal";
import { CTAButton } from "@/components/cta-button";
import { fadeUpSmall } from "@/lib/motion";

export function OrderCTA() {
  return (
    <section className="relative overflow-hidden bg-espresso-2 py-24 sm:py-28">
      <div
        aria-hidden
        className="absolute -left-24 top-1/2 h-[28rem] w-[28rem] -translate-y-1/2 rounded-full bg-amber/20 blur-[120px]"
      />
      <div
        aria-hidden
        className="absolute -right-24 top-1/2 h-[24rem] w-[24rem] -translate-y-1/2 rounded-full bg-chili/10 blur-[120px]"
      />

      <Reveal variants={fadeUpSmall} className="relative mx-auto max-w-3xl px-5 text-center sm:px-8">
        <span className="mb-5 block font-sans text-xs font-semibold uppercase tracking-[0.3em] text-amber">
          Hungry already?
        </span>
        <h2 className="text-balance font-display text-4xl leading-[1.1] text-cream sm:text-5xl">
          Your next favorite plate is one call away
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-balance text-base leading-relaxed text-cream/60 sm:text-lg">
          Fresh, fast, and full of flavor. Order ahead and we&apos;ll have it ready for you.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <CTAButton href="tel:+233302779009" variant="solid">
            Order Now
          </CTAButton>
          <CTAButton href="/menu" variant="outline">
            View Menu
          </CTAButton>
        </div>
      </Reveal>
    </section>
  );
}
