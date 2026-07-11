import type { Metadata } from "next";

import { Section } from "@/components/section";
import { Reveal, Stagger } from "@/components/reveal";
import { MenuRow } from "@/components/menu-row";
import { OrderCTA } from "@/components/order-cta";
import { CATEGORIES, getDishesByCategory, type Category } from "@/lib/dishes";
import { fadeUpSmall } from "@/lib/motion";

export const metadata: Metadata = {
  title: "The Menu | ChopShop Ghana",
  description:
    "Every ChopShop dish, priced in Ghana cedis — jollof and fried rice, boiled yam, banku, grilled tilapia, and smoky grills, made fresh in Accra.",
};

const TONES: Record<Category, "espresso" | "espresso-2"> = {
  rice: "espresso",
  yam: "espresso-2",
  banku: "espresso",
  seafood: "espresso-2",
  grills: "espresso",
};

export default function MenuPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-espresso pb-16 pt-40 sm:pt-48">
        <div
          aria-hidden
          className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(232,163,61,0.16),transparent_65%)]"
        />
        <Reveal variants={fadeUpSmall} className="relative mx-auto max-w-3xl px-5 text-center sm:px-8">
          <span className="mb-5 block font-sans text-xs font-semibold uppercase tracking-[0.3em] text-amber">
            The Full Menu
          </span>
          <h1 className="text-balance font-display text-5xl leading-[1.08] text-cream sm:text-6xl">
            Every plate, priced and ready
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-balance text-base leading-relaxed text-cream/60 sm:text-lg">
            From smoky jollof to hand-pounded banku — every dish we serve, in Ghana cedis. Items marked{" "}
            <span className="text-amber">MP</span> are priced fresh in-store.
          </p>
        </Reveal>
      </section>

      {CATEGORIES.map((category) => {
        const dishes = getDishesByCategory(category.id);
        const tone = TONES[category.id];

        return (
          <Section
            key={category.id}
            id={category.id}
            tone={tone}
            kicker={category.label}
            title={category.title}
            subtitle={category.blurb}
          >
            <Stagger className="mx-auto max-w-3xl" stagger={0.08}>
              {dishes.map((dish) => (
                <MenuRow key={dish.slug} dish={dish} />
              ))}
            </Stagger>
          </Section>
        );
      })}

      <OrderCTA />
    </>
  );
}
