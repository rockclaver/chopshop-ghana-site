import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { RemoteImage } from "@/components/ui/RemoteImage";
import { stats } from "@/data/site";
import { moreDishes } from "@/data/menu";

const storyImage = moreDishes.find((d) => d.slug === "ghana-jollof-spicy-chicken-wings")!;

export function AboutSection() {
  return (
    <section id="about" className="relative overflow-hidden bg-cream py-24 text-espresso sm:py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-6 sm:px-8 lg:grid-cols-2">
        <Reveal group className="flex flex-col gap-8">
          <SectionHeading
            kicker="Our story"
            title="Where quality meets excellent service"
            tone="espresso"
            description="Founded in 2019, ChopShop Ghana was built on one idea: everyday Ghanaian food, cooked with fresh ingredients and served with a modern twist — without losing the soul of home cooking."
          />
          <RevealItem as="p" className="max-w-lg text-base leading-relaxed text-espresso/70">
            From our kitchen in Accra, every plate is prepared to order — fresh vegetables, honest
            spice, and proteins grilled the way you actually want them. It&apos;s the food you
            grew up on, elevated for the table you sit at today.
          </RevealItem>

          <RevealItem className="grid grid-cols-3 gap-6 border-t border-espresso/10 pt-8">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col gap-1">
                <span className="font-display text-3xl text-chili sm:text-4xl">
                  {stat.animate ? (
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  ) : (
                    stat.value
                  )}
                </span>
                <span className="text-xs uppercase tracking-wide text-espresso/60 sm:text-sm">
                  {stat.label}
                </span>
              </div>
            ))}
          </RevealItem>
        </Reveal>

        <Reveal className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] shadow-2xl shadow-espresso/20">
          <RemoteImage
            src={storyImage.image!}
            alt="Fresh ChopShop Ghana dish, plated"
            fill
            sizes="(min-width: 1024px) 480px, 90vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-espresso/40 via-transparent to-transparent" />
        </Reveal>
      </div>
    </section>
  );
}
