import { getSignatureDishes } from "@/lib/dishes";
import { DishCard } from "@/components/dish-card";
import { Stagger, StaggerItem } from "@/components/reveal";

const SPANS = [
  "lg:col-span-3",
  "lg:col-span-3",
  "lg:col-span-2",
  "lg:col-span-2",
  "lg:col-span-2",
  "lg:col-span-6",
];

const ASPECTS = [
  "aspect-[4/5]",
  "aspect-[4/5]",
  "aspect-square",
  "aspect-square",
  "aspect-square",
  "aspect-[16/10] lg:aspect-[3/1]",
];

export function SignatureGrid() {
  const dishes = getSignatureDishes();

  return (
    <Stagger className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-6" stagger={0.1}>
      {dishes.map((dish, i) => (
        <StaggerItem key={dish.slug} className={SPANS[i] ?? "lg:col-span-2"}>
          <DishCard
            dish={dish}
            aspect={ASPECTS[i] ?? "aspect-square"}
            sizes={
              i === 5
                ? "(min-width: 1024px) 90vw, 100vw"
                : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            }
          />
        </StaggerItem>
      ))}
    </Stagger>
  );
}
