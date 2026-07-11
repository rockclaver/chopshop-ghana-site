import type { Metadata } from "next";
import { Reveal } from "@/components/motion/Reveal";
import { RevealGroup, RevealItem } from "@/components/motion/RevealGroup";
import { GrainOverlay } from "@/components/ui/GrainOverlay";
import { MenuListItem } from "@/components/ui/MenuListItem";
import { Button } from "@/components/ui/Button";
import { CATEGORIES, dishesByCategory } from "@/data/menu";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "The full ChopShop Ghana menu — rice, yam, banku, seafood and grills, priced in cedis, cooked fresh in Accra.",
};

const categoryNotes: Record<string, string> = {
  Rice: "Jollof, fried and steamed rice, built around bold Ghanaian seasoning.",
  Yam: "Boiled yam, yam chips and hearty gravies.",
  Banku: "Fermented corn and cassava dough, served hot with stew.",
  Seafood: "Whole grilled and fried tilapia, smoked salmon and seafood-loaded rice.",
  Grills: "Open-flame chicken, plantain and garifotor, char-kissed to order.",
};

export default function MenuPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-espresso-950 pb-16 pt-36 sm:pb-20 sm:pt-44">
        <div className="pointer-events-none absolute -right-32 top-0 h-96 w-96 rounded-full bg-amber/15 blur-[110px]" />
        <GrainOverlay />
        <Reveal className="relative mx-auto max-w-3xl px-6 text-center sm:px-8">
          <p className="text-xs font-medium uppercase tracking-[0.35em] text-amber">The Menu</p>
          <h1 className="mt-5 text-balance font-display text-5xl italic leading-[1.05] text-cream sm:text-6xl">
            Every dish, made to satisfy
          </h1>
          <p className="mt-6 text-base leading-relaxed text-cream/60">
            Rice, yam, banku, seafood and grills — every plate cooked fresh in our Accra kitchen
            and priced in cedis. No substitutes, no shortcuts.
          </p>
        </Reveal>
      </section>

      {CATEGORIES.map((category, index) => {
        const dishes = dishesByCategory(category);
        if (dishes.length === 0) return null;
        return (
          <section
            key={category}
            id={category.toLowerCase()}
            className={`relative py-16 sm:py-20 ${index % 2 === 1 ? "bg-espresso-900" : "bg-espresso-950"}`}
          >
            <div className="mx-auto max-w-4xl px-6 sm:px-8">
              <Reveal className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <h2 className="font-display text-3xl italic text-cream sm:text-4xl">{category}</h2>
                <p className="text-sm text-cream/45">{categoryNotes[category]}</p>
              </Reveal>

              <RevealGroup className="mt-8">
                {dishes.map((dish) => (
                  <RevealItem key={dish.slug}>
                    <MenuListItem dish={dish} />
                  </RevealItem>
                ))}
              </RevealGroup>
            </div>
          </section>
        );
      })}

      <section className="relative bg-espresso-900 py-20 sm:py-24">
        <div className="mx-auto flex max-w-3xl flex-col items-center px-6 text-center sm:px-8">
          <h2 className="text-balance font-display text-3xl italic text-cream sm:text-4xl">
            Ready when you are
          </h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-cream/55">
            Call ahead for pickup or delivery — {SITE.contact.hours}, {SITE.contact.address}.
          </p>
          <div className="mt-8">
            <Button href={SITE.contact.phoneHref}>Call {SITE.contact.phone}</Button>
          </div>
        </div>
      </section>
    </>
  );
}
