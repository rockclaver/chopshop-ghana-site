import { Reveal } from "@/components/motion/Reveal";
import { Marquee } from "@/components/ui/Marquee";
import { GALLERY_IMAGES } from "@/data/menu";

export function GalleryStrip() {
  return (
    <section className="relative overflow-hidden bg-espresso-950 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <Reveal className="max-w-xl">
          <p className="text-xs font-medium uppercase tracking-[0.35em] text-amber">From the Kitchen</p>
          <h2 className="mt-4 text-balance font-display text-4xl italic leading-tight text-cream sm:text-5xl">
            A closer look at every plate
          </h2>
        </Reveal>
      </div>

      <Reveal className="mt-12">
        <Marquee images={GALLERY_IMAGES} />
      </Reveal>
    </section>
  );
}
