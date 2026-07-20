import type { Metadata } from "next";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { RemoteImage } from "@/components/ui/RemoteImage";
import { CATEGORY_LABELS, allDishes, formatPrice, type MenuCategory } from "@/data/menu";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Menu | ChopShop Ghana",
  description:
    "The full ChopShop Ghana menu — rice, yam, banku, seafood, and grills, every dish with real cedi pricing.",
};

const categoryOrder: MenuCategory[] = ["rice", "yam", "banku", "seafood", "grills"];

export default function MenuPage() {
  return (
    <div className="grain relative bg-espresso pb-24 pt-36 sm:pt-40">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-1/4 top-0 h-[32rem] w-[32rem] rounded-full bg-amber/15 blur-[140px]"
      />

      <header className="relative mx-auto max-w-4xl px-6 text-center sm:px-8">
        <Reveal group className="flex flex-col items-center gap-5">
          <RevealItem
            as="span"
            className="text-xs font-semibold uppercase tracking-[0.35em] text-amber"
          >
            The full menu
          </RevealItem>
          <RevealItem
            as="h1"
            className="font-display text-balance text-5xl leading-[1.05] text-cream sm:text-6xl"
          >
            Every dish, every price
          </RevealItem>
          <RevealItem as="p" className="max-w-xl text-base text-cream/70 sm:text-lg">
            Real Ghanaian cooking, priced in cedis, no surprises. Browse by category or scroll
            straight through — everything on this page is what actually leaves our kitchen.
          </RevealItem>
        </Reveal>
      </header>

      <div className="relative mx-auto mt-16 flex max-w-3xl flex-col gap-20 px-6 sm:px-8">
        {categoryOrder.map((category) => {
          const items = allDishes.filter((dish) => dish.category === category);
          if (items.length === 0) return null;

          return (
            <section key={category} id={category} className="scroll-mt-28">
              <Reveal className="mb-8 flex items-baseline justify-between gap-4 border-b border-cream/10 pb-4">
                <h2 className="font-display text-3xl text-cream sm:text-4xl">
                  {CATEGORY_LABELS[category]}
                </h2>
                <span className="text-xs uppercase tracking-[0.25em] text-cream/40">
                  {items.length} {items.length === 1 ? "dish" : "dishes"}
                </span>
              </Reveal>

              <Reveal group className="flex flex-col divide-y divide-cream/10">
                {items.map((dish) => (
                  <RevealItem
                    key={dish.slug}
                    className="group flex items-center gap-5 py-5"
                  >
                    <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl">
                      {dish.image ? (
                        <RemoteImage
                          src={dish.image}
                          alt={dish.name}
                          fill
                          sizes="64px"
                          className="object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-olive/40 to-espresso-light text-[10px] text-cream/50">
                          ChopShop
                        </div>
                      )}
                    </div>
                    <div className="flex flex-1 flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <div className="min-w-[12rem]">
                        <h3 className="font-display text-lg text-cream">{dish.name}</h3>
                        <p className="max-w-md text-sm leading-relaxed text-cream/55">
                          {dish.description}
                        </p>
                      </div>
                      <span className="shrink-0 font-display text-xl text-amber">
                        {formatPrice(dish.price)}
                      </span>
                    </div>
                  </RevealItem>
                ))}
              </Reveal>
            </section>
          );
        })}
      </div>

      <Reveal className="relative mx-auto mt-24 max-w-3xl px-6 text-center sm:px-8">
        <p className="text-sm text-cream/50">
          Prices in Ghana cedis (₵). Ask your server about today&apos;s market-priced specials.
          Questions? Call {siteConfig.phone} or email{" "}
          <a href={`mailto:${siteConfig.email}`} className="link-sweep text-amber">
            {siteConfig.email}
          </a>
          .
        </p>
      </Reveal>
    </div>
  );
}
