"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

type RemoteImageProps = Omit<ImageProps, "onError" | "alt"> & {
  alt: string;
  /** Extra classes applied to the fallback gradient panel. */
  fallbackClassName?: string;
};

/**
 * A next/image wrapper that swallows load failures and swaps in a warm
 * amber/olive gradient panel instead of a broken-image glyph.
 */
export function RemoteImage({
  alt,
  className,
  fallbackClassName,
  // chopshopgh.com is a small shared WordPress host, not a CDN — proxying
  // every image through Next's optimizer (with its internal fetch timeout)
  // is unreliable under any real concurrency. Fetch directly by default;
  // layout stability, lazy-loading, and the onError fallback all still work.
  unoptimized = true,
  ...props
}: RemoteImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={cn(
          "flex h-full w-full items-center justify-center bg-gradient-to-br from-amber/40 via-olive/30 to-espresso",
          fallbackClassName,
          className,
        )}
      >
        <FlameGlyph className="h-8 w-8 text-cream/70" />
      </div>
    );
  }

  return (
    <Image
      alt={alt}
      className={className}
      unoptimized={unoptimized}
      onError={() => setFailed(true)}
      {...props}
    />
  );
}

function FlameGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 2c1.2 2.4-.4 3.8-1.6 5.2C8.8 9 7.5 10.8 7.5 13a4.5 4.5 0 0 0 9 0c0-1.4-.5-2.3-1.1-3.2.9.4 2.1 1.6 2.1 3.7a5.5 5.5 0 1 1-11 0c0-4 2.6-6 3.8-7.8C11 4.5 11.6 3.3 12 2Z"
        fill="currentColor"
      />
    </svg>
  );
}
