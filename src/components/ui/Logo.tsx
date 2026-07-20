import { cn } from "@/lib/utils";

/**
 * Coded wordmark: a small flame/chili accent mark leading "ChopShop" set in
 * Fraunces, with "Ghana" as a compact kicker beneath. The icon sits at a
 * fixed left position so the layout never depends on guessing text-width
 * from SVG <text> metrics.
 */
export function Logo({
  className,
  tone = "cream",
}: {
  className?: string;
  tone?: "cream" | "espresso";
}) {
  const ink = tone === "cream" ? "#F7F1E6" : "#16130F";
  return (
    <svg
      viewBox="0 0 196 56"
      className={cn("h-10 w-auto", className)}
      role="img"
      aria-label="ChopShop Ghana"
    >
      <g transform="translate(0 6) scale(0.92)" fill="#E8A33D" fillRule="evenodd">
        <path
          clipRule="evenodd"
          d="M12.963 2.286a.75.75 0 0 0-1.071-.136 9.742 9.742 0 0 0-3.539 6.176 7.547 7.547 0 0 1-1.705-1.715.75.75 0 0 0-1.152-.082A9 9 0 1 0 15.68 4.534a7.46 7.46 0 0 1-2.717-2.248ZM15.75 14.25a3.75 3.75 0 1 1-7.313-1.172c.628.465 1.35.81 2.132 1a5.99 5.99 0 0 1 1.925-3.545 3.75 3.75 0 0 1 3.256 3.717Z"
        />
      </g>
      <text
        x="30"
        y="32"
        fontFamily="var(--font-display), serif"
        fontSize="27"
        fontWeight="600"
        fill={ink}
      >
        ChopShop
      </text>
      <text
        x="31"
        y="48"
        fontFamily="var(--font-sans), sans-serif"
        fontSize="10"
        fontWeight="500"
        letterSpacing="4"
        fill="#E8A33D"
      >
        GHANA
      </text>
    </svg>
  );
}
