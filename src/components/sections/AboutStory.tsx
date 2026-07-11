import { Reveal } from "@/components/motion/Reveal";
import { RevealGroup, RevealItem } from "@/components/motion/RevealGroup";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { FoodImage } from "@/components/ui/FoodImage";
import { GrainOverlay } from "@/components/ui/GrainOverlay";
import { MENU } from "@/data/menu";
import { SITE } from "@/data/site";

const storyImage = MENU.find((d) => d.slug === "grilled-chicken")!;

export function AboutStory() {
  return (
    <section id="about" className="relative overflow-hidden bg-espresso-900 py-24 sm:py-32">
      <GrainOverlay className="opacity-60" />
      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-6 sm:px-8 lg:grid-cols-2 lg:gap-20">
        <Reveal className="relative aspect-[5/4] w-full">
          <div className="pointer-events-none absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-sage/20 via-transparent to-amber/20 blur-xl" />
          <div className="relative h-full w-full overflow-hidden rounded-3xl border border-cream/10">
            <FoodImage
              src={storyImage.image}
              alt="ChopShop chefs preparing food fresh on the grill"
              fill
              sizes="(min-width: 1024px) 45vw, 90vw"
              className="object-cover"
              wrapperClassName="absolute inset-0"
            />
          </div>
          <div className="absolute -bottom-6 -right-4 rounded-2xl border border-cream/10 bg-espresso-950/90 px-6 py-5 backdrop-blur sm:-right-8">
            <p className="font-display text-3xl italic text-amber">{SITE.founded.date.slice(0, 4)}</p>
            <p className="mt-1 text-xs uppercase tracking-[0.25em] text-cream/50">Est. in Accra</p>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="text-xs font-medium uppercase tracking-[0.35em] text-amber">Our Story</p>
            <h2 className="mt-4 text-balance font-display text-4xl italic leading-tight text-cream sm:text-5xl">
              Where quality meets excellent service
            </h2>
            <p className="mt-6 text-base leading-relaxed text-cream/60">
              ChopShop opened its doors in Accra on {SITE.founded.display} with one idea: Ghanaian
              food deserves the same care as any fine kitchen in the world. We source fresh fish,
              meat and produce daily, cook every stew and gravy slow, and plate each order like it
              is the only one we are making tonight.
            </p>
            <p className="mt-4 text-base leading-relaxed text-cream/60">
              It is authentic Ghanaian taste with a modern twist — the jollof, banku and yam you
              grew up on, sharpened by technique and finished with real hospitality.
            </p>
          </Reveal>

          <RevealGroup className="mt-10 grid grid-cols-3 gap-6 border-t border-cream/10 pt-10">
            {SITE.stats.map((stat) => (
              <RevealItem key={stat.label}>
                <AnimatedCounter
                  value={stat.value}
                  suffix={stat.suffix}
                  grouped={stat.grouped}
                  className="font-display text-3xl italic text-amber sm:text-4xl"
                />
                <p className="mt-2 text-xs leading-snug text-cream/50 sm:text-sm">{stat.label}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}
