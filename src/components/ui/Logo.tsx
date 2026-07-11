import { cn } from "@/lib/cn";

function FlameGlyph({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M12.4 1.6c.6 2.4-.4 3.9-1.8 5.4-1.6 1.7-3.3 3.5-3.3 6.4a5.3 5.3 0 0 0 5.2 5.4c-.9-1-1.2-2-.9-3.1.3-1 .9-1.7 1.6-2.5.4 1 .9 1.6 1.6 2.2 1 .9 1.6 1.9 1.6 3.3a5.3 5.3 0 0 1-5.3 5.3A8.1 8.1 0 0 1 3 15.9C3 9.7 8 7.4 9.9 4.9c1-1.3 1.6-2.1 2.5-3.3Z"
        fill="url(#flameGradient)"
      />
      <defs>
        <linearGradient id="flameGradient" x1="3" y1="1.6" x2="17.5" y2="22.9" gradientUnits="userSpaceOnUse">
          <stop stopColor="#E8A33D" />
          <stop offset="1" stopColor="#D8402E" />
        </linearGradient>
      </defs>
    </svg>
  );
}

interface LogoProps {
  className?: string;
  showKicker?: boolean;
  size?: "sm" | "md" | "lg";
}

const sizeMap = {
  sm: { text: "text-xl", glyph: "h-4 w-4", kicker: "text-[9px]" },
  md: { text: "text-2xl", glyph: "h-5 w-5", kicker: "text-[10px]" },
  lg: { text: "text-4xl sm:text-5xl", glyph: "h-8 w-8 sm:h-9 sm:w-9", kicker: "text-xs" },
};

export function Logo({ className, showKicker = true, size = "md" }: LogoProps) {
  const s = sizeMap[size];
  return (
    <span className={cn("inline-flex flex-col leading-none select-none", className)}>
      <span className={cn("inline-flex items-center gap-1.5 font-display italic text-cream", s.text)}>
        ChopShop
        <FlameGlyph className={cn(s.glyph, "shrink-0 -translate-y-[2px]")} />
      </span>
      {showKicker && (
        <span
          className={cn(
            "mt-1 font-sans uppercase tracking-[0.32em] text-sage",
            s.kicker,
          )}
        >
          Ghana
        </span>
      )}
    </span>
  );
}
