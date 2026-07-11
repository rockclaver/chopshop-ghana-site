import { Section } from "@/components/section";
import { Stagger, StaggerItem } from "@/components/reveal";
import { AnimatedCounter } from "@/components/animated-counter";
import { scaleIn } from "@/lib/motion";

const STATS = [
  { to: 10000, suffix: "+", label: "Meals served" },
  { to: 50, suffix: "+", label: "Dishes on the menu" },
  { to: 2019, suffix: "", label: "Est. in Accra" },
];

export function About() {
  return (
    <Section
      id="about"
      tone="cream"
      kicker="Our Story"
      title="Where quality meets excellent service"
      subtitle="Founded in 2019 in the heart of Accra, ChopShop set out to do one thing exceptionally well: honest Ghanaian cooking made with fresh ingredients and a modern touch, without losing the soul of the dishes we grew up on."
    >
      <Stagger className="grid grid-cols-1 gap-8 border-t border-espresso/10 pt-12 sm:grid-cols-3" stagger={0.15}>
        {STATS.map((stat) => (
          <StaggerItem key={stat.label} variants={scaleIn}>
            <p className="font-display text-5xl text-espresso sm:text-6xl">
              <AnimatedCounter to={stat.to} suffix={stat.suffix} />
            </p>
            <p className="mt-2 font-sans text-sm font-medium uppercase tracking-[0.15em] text-olive">
              {stat.label}
            </p>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
