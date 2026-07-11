interface LogoProps {
  className?: string;
  tone?: "cream" | "espresso";
  showKicker?: boolean;
}

/**
 * Elegant "ChopShop" wordmark in Fraunces with a small hand-drawn flame/chili
 * accent in amber, and an optional "Ghana" kicker.
 */
export function Logo({ className, tone = "cream", showKicker = true }: LogoProps) {
  const ink = tone === "cream" ? "#F7F1E6" : "#16130F";

  return (
    <svg
      viewBox="0 0 300 64"
      className={className}
      role="img"
      aria-label="ChopShop Ghana"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <text
        x="0"
        y="38"
        fontFamily="var(--font-display), serif"
        fontSize="34"
        fontWeight={600}
        letterSpacing="-0.01em"
        fill={ink}
      >
        Chop<tspan fill="#E8A33D">Shop</tspan>
      </text>

      {/* flame / chili accent */}
      <path
        d="M258 12c2.8 3.6 4.4 6.9 4.4 10.2 0 4.6-3.4 7.6-7.4 7.6-4.4 0-7.8-3.3-7.8-7.9 0-2 .7-3.9 1.9-5.9-1 4 .4 6.6 2.4 6.6 1.6 0 2.6-1.3 2.2-3.1-.6-2.6.6-5.6 4.3-7.5Z"
        fill="#D8402E"
      />
      <path
        d="M256.6 18.6c1 1.6 1.5 3 1.4 4.3-.1 1.9-1.6 3.1-3.3 3-1.8-.1-3-1.6-2.8-3.5.4-2 1.9-3.2 4.7-3.8Z"
        fill="#E8A33D"
      />

      {showKicker ? (
        <text
          x="1"
          y="55"
          fontFamily="var(--font-sans), sans-serif"
          fontSize="10.5"
          fontWeight={500}
          letterSpacing="0.42em"
          fill={ink}
          opacity={0.62}
        >
          GHANA
        </text>
      ) : null}
    </svg>
  );
}
