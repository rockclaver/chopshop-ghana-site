"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";

type DishImageProps = Omit<ImageProps, "onError" | "alt"> & { alt: string };

/**
 * next/image wrapper that swaps a failed remote fetch for a warm,
 * on-brand gradient panel instead of a broken-image glyph.
 */
export function DishImage({ alt, className, ...props }: DishImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={className}
        style={{
          background:
            "radial-gradient(120% 120% at 20% 15%, rgba(232,163,61,0.55), transparent 60%), linear-gradient(140deg, #6B7357 0%, #16130F 70%)",
        }}
        role="img"
        aria-label={alt}
      >
        <span className="sr-only">{alt}</span>
      </div>
    );
  }

  return (
    <Image
      {...props}
      alt={alt}
      className={className}
      onError={() => setFailed(true)}
    />
  );
}
