import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { RevealItem } from "@/components/ui/Reveal";

export function SectionHeading({
  kicker,
  title,
  description,
  align = "left",
  tone = "cream",
  className,
}: {
  kicker: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  tone?: "cream" | "espresso";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        align === "center" && "items-center text-center",
        className,
      )}
    >
      <RevealItem
        as="span"
        className={cn(
          "text-xs font-semibold uppercase tracking-[0.3em]",
          tone === "cream" ? "text-amber" : "text-chili",
        )}
      >
        {kicker}
      </RevealItem>
      <RevealItem
        as="h2"
        className={cn(
          "font-display text-balance text-4xl leading-[1.05] sm:text-5xl md:text-6xl",
          tone === "cream" ? "text-cream" : "text-espresso",
        )}
      >
        {title}
      </RevealItem>
      {description ? (
        <RevealItem
          as="p"
          className={cn(
            "max-w-xl text-base sm:text-lg",
            tone === "cream" ? "text-cream/70" : "text-espresso/70",
          )}
        >
          {description}
        </RevealItem>
      ) : null}
    </div>
  );
}
