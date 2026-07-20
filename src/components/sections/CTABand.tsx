import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/data/site";

export function CTABand() {
  return (
    <section
      id="order"
      className="grain relative overflow-hidden bg-gradient-to-br from-chili via-chili/90 to-amber py-24 text-cream"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -left-20 top-0 h-72 w-72 rounded-full bg-cream/10 blur-3xl"
      />
      <Reveal
        group
        className="relative mx-auto flex max-w-3xl flex-col items-center gap-6 px-6 text-center sm:px-8"
      >
        <RevealItem
          as="span"
          className="text-xs font-semibold uppercase tracking-[0.35em] text-cream/80"
        >
          Hungry already?
        </RevealItem>
        <RevealItem as="h2" className="font-display text-balance text-4xl sm:text-5xl">
          Your next favourite plate is one order away
        </RevealItem>
        <RevealItem as="p" className="max-w-lg text-base text-cream/85 sm:text-lg">
          Order online for pickup or delivery across Accra, or call ahead and we&apos;ll have it
          ready hot.
        </RevealItem>
        <RevealItem className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <Button href={siteConfig.phoneHref} className="bg-cream text-espresso hover:bg-espresso hover:text-cream">
            Order Now
          </Button>
          <Button href="/menu" variant="outline" className="border-cream/60 text-cream">
            View Menu
          </Button>
        </RevealItem>
      </Reveal>
    </section>
  );
}
