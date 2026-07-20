"use client";

import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(callback: () => void) {
  const mql = window.matchMedia(QUERY);
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

function getSnapshot() {
  return window.matchMedia(QUERY).matches;
}

/** The server has no matchMedia — assume motion is not reduced, same as the client's first paint. */
function getServerSnapshot() {
  return false;
}

/**
 * SSR-safe `prefers-reduced-motion` read. Using `useSyncExternalStore` (React's
 * purpose-built API for exactly this "browser-only value that can differ from
 * the server" problem) means the server and the client's first paint always
 * agree — no hydration mismatch — and React transparently re-syncs to the
 * real value immediately after, with no manual mount-gating `useEffect`.
 */
export function useMountedReducedMotion(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
