import { DishCard } from "@/components/ui/DishCard";
import { RevealGroup, RevealItem } from "@/components/motion/RevealGroup";
import { Reveal } from "@/components/motion/Reveal";
import { SIGNATURE_DISHES } from "@/data/menu";

export function SignatureDishes() {
  const [lead, ...rest] = SIGNATURE_DISHES;

  return (
    <section id="signature" className="relative bg-espresso-950 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <Reveal className="max-w-xl">
          <p className="text-xs font-medium uppercase tracking-[0.35em] text-amber">Today&rsquo;s Signature</p>
          <h2 className="mt-4 text-balance font-display text-4xl italic leading-tight text-cream sm:text-5xl">
            Plates worth building your day around
          </h2>
          <p className="mt-5 text-base leading-relaxed text-cream/60">
            A rotating edit of the dishes our kitchen is proudest of — fresh, generous, and
            unmistakably ChopShop.
          </p>
        </Reveal>

        <RevealGroup className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:auto-rows-[260px]">
          <RevealItem className="sm:col-span-2 lg:col-span-2 lg:row-span-2">
            <DishCard dish={lead} variant="feature" preload sizes="(min-width: 1024px) 50vw, 100vw" className="h-full" />
          </RevealItem>
          {rest.map((dish) => (
            <RevealItem key={dish.slug}>
              <DishCard dish={dish} variant="feature" className="h-full" />
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
