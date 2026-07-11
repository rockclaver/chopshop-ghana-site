import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DishCard } from "@/components/ui/DishCard";
import { signatureDishes } from "@/data/menu";

export function SignatureGrid() {
  const [feature, ...rest] = signatureDishes;

  return (
    <section className="relative bg-espresso py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <SectionHeading
          kicker="Today's Signature"
          title="Plates worth crossing Accra for"
          description="An editorial pick of the dishes our kitchen is proudest of right now — bold flavor, honest ingredients, plated with care."
          className="mb-14"
        />

        <Reveal group className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <DishCard
            dish={feature}
            imageAspect="aspect-[4/5] md:aspect-auto md:h-full"
            className="md:col-span-2 md:row-span-2"
            priority
          />
          {rest.map((dish) => (
            <DishCard key={dish.slug} dish={dish} imageAspect="aspect-[4/3]" />
          ))}
        </Reveal>
      </div>
    </section>
  );
}
