import { FoodImage } from "./FoodImage";
import type { Dish } from "@/data/menu";

export function MenuListItem({ dish }: { dish: Dish }) {
  return (
    <div className="group flex items-start gap-5 border-b border-cream/8 py-6 first:pt-0 last:border-b-0">
      <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-cream/10 bg-espresso-800 sm:h-24 sm:w-24">
        <FoodImage
          src={dish.image}
          alt={dish.name}
          fill
          sizes="96px"
          className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
          wrapperClassName="absolute inset-0"
        />
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-baseline gap-3">
          <h3 className="font-display text-xl italic leading-snug text-cream sm:text-2xl">
            {dish.name}
          </h3>
          <span
            aria-hidden="true"
            className="hidden flex-1 translate-y-[-2px] border-b border-dotted border-cream/25 sm:block"
          />
          {dish.price !== undefined ? (
            <span className="shrink-0 font-display text-lg text-amber sm:text-xl">₵{dish.price}</span>
          ) : (
            <span className="shrink-0 text-xs uppercase tracking-widest text-sage">Ask in-store</span>
          )}
        </div>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-cream/55">{dish.description}</p>
        {dish.trending && (
          <span className="mt-3 inline-block rounded-full bg-chili/15 px-3 py-1 text-[10px] font-medium uppercase tracking-widest text-chili-soft">
            Trending
          </span>
        )}
      </div>
    </div>
  );
}
