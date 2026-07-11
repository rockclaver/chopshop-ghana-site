"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";
import { cn } from "@/lib/cn";

type FoodImageProps = Omit<ImageProps, "onError"> & {
  wrapperClassName?: string;
};

/**
 * Wraps next/image with a graceful fallback: if the remote ChopShop photo
 * fails to load, we swap in a warm gradient plate instead of a broken icon.
 */
export function FoodImage({ wrapperClassName, className, alt, ...props }: FoodImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={cn(
          "flex items-center justify-center bg-gradient-to-br from-espresso-800 via-espresso-900 to-espresso-950",
          wrapperClassName,
          className,
        )}
        role="img"
        aria-label={typeof alt === "string" ? alt : "ChopShop dish"}
      >
        <span className="font-display italic text-amber/70 text-sm px-4 text-center">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <Image
      alt={alt}
      className={className}
      onError={() => setFailed(true)}
      {...props}
    />
  );
}
