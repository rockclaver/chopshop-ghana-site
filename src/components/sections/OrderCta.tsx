import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { GrainOverlay } from "@/components/ui/GrainOverlay";
import { SITE } from "@/data/site";

export function OrderCta() {
  return (
    <section id="order" className="relative overflow-hidden bg-espresso-900 py-24 sm:py-28">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[36rem] w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber/15 blur-[130px]" />
      <GrainOverlay className="opacity-70" />

      <Reveal className="relative mx-auto flex max-w-4xl flex-col items-center px-6 text-center sm:px-8">
        <p className="text-xs font-medium uppercase tracking-[0.35em] text-amber">Hot &amp; Ready</p>
        <h2 className="mt-5 text-balance font-display text-4xl italic leading-[1.1] text-cream sm:text-5xl lg:text-6xl">
          Fresh Ghanaian food, delivered in as little as 30 minutes
        </h2>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-cream/60">
          Call ahead or stop by our Accra kitchen — either way, your plate is cooked to order and
          out the door fast.
        </p>
        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
          <Button href={SITE.contact.phoneHref} variant="primary">
            Call {SITE.contact.phone}
          </Button>
          <Button href="/menu" variant="secondary">
            Browse the Menu
          </Button>
        </div>
      </Reveal>
    </section>
  );
}
