import { Marquee } from "@/components/ui/Marquee";
import { galleryImages } from "@/data/menu";

export function MarqueeSection() {
  return (
    <section className="relative overflow-hidden bg-espresso py-20">
      <div className="mb-10 px-6 text-center sm:px-8">
        <span className="text-xs font-semibold uppercase tracking-[0.3em] text-amber">
          From the pass
        </span>
        <h2 className="mt-3 font-display text-3xl text-cream sm:text-4xl">
          Straight out of the kitchen
        </h2>
      </div>
      <Marquee images={galleryImages} />
    </section>
  );
}
