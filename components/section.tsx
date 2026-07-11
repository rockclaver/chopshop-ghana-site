import type { ReactNode } from "react";

import { Reveal } from "@/components/reveal";
import { fadeUpSmall } from "@/lib/motion";

interface SectionProps {
  id?: string;
  tone?: "espresso" | "espresso-2" | "cream";
  kicker?: string;
  title?: ReactNode;
  subtitle?: ReactNode;
  align?: "left" | "center";
  className?: string;
  children?: ReactNode;
  headerClassName?: string;
}

const TONE_CLASSES: Record<NonNullable<SectionProps["tone"]>, string> = {
  espresso: "bg-espresso text-cream",
  "espresso-2": "bg-espresso-2 text-cream",
  cream: "bg-cream text-espresso",
};

/** Consistent section shell: tone, container, and an optional reveal-in header. */
export function Section({
  id,
  tone = "espresso",
  kicker,
  title,
  subtitle,
  align = "left",
  className,
  headerClassName,
  children,
}: SectionProps) {
  return (
    <section id={id} className={`relative ${TONE_CLASSES[tone]} ${className ?? ""}`}>
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 md:py-32">
        {title || kicker || subtitle ? (
          <Reveal
            variants={fadeUpSmall}
            className={`mb-14 max-w-2xl md:mb-20 ${align === "center" ? "mx-auto text-center" : ""} ${headerClassName ?? ""}`}
          >
            {kicker ? (
              <span
                className={`mb-4 block font-sans text-xs font-semibold uppercase tracking-[0.3em] ${
                  tone === "cream" ? "text-olive" : "text-amber"
                }`}
              >
                {kicker}
              </span>
            ) : null}
            {title ? (
              <h2 className="text-balance font-display text-4xl leading-[1.08] sm:text-5xl">{title}</h2>
            ) : null}
            {subtitle ? (
              <p
                className={`mt-5 text-balance text-base leading-relaxed sm:text-lg ${
                  tone === "cream" ? "text-espresso/65" : "text-cream/60"
                }`}
              >
                {subtitle}
              </p>
            ) : null}
          </Reveal>
        ) : null}
        {children}
      </div>
    </section>
  );
}
