import { RemoteImage } from "@/components/ui/RemoteImage";

/** Auto-scrolling food-photo strip. Pure CSS animation, paused on hover/focus. */
export function Marquee({ images }: { images: string[] }) {
  const track = [...images, ...images];
  return (
    <div className="group relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
      <div className="flex w-max animate-marquee gap-4 group-hover:[animation-play-state:paused] motion-reduce:animate-none">
        {track.map((src, i) => (
          <div
            key={`${src}-${i}`}
            className="relative h-56 w-72 shrink-0 overflow-hidden rounded-xl border border-cream/10 sm:h-64 sm:w-80"
          >
            <RemoteImage
              src={src}
              alt="ChopShop Ghana dish"
              fill
              sizes="320px"
              className="object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
