"use client";

import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const mql = window.matchMedia(QUERY);
  mql.addEventListener("change", onChange);
  return () => mql.removeEventListener("change", onChange);
}

function getSnapshot() {
  return window.matchMedia(QUERY).matches;
}

/** Always `false` for the server render — matches the client's first paint. */
function getServerSnapshot() {
  return false;
}

/**
 * Hydration-safe alternative to Framer Motion's `useReducedMotion`.
 *
 * Framer's hook reads `matchMedia` synchronously on the client's first
 * render, so it can disagree with the server (which always assumes "no
 * preference") and trigger a React hydration mismatch whenever it's used to
 * choose *what gets rendered* (DOM structure, className, initial text/motion
 * values). `useSyncExternalStore`'s `getServerSnapshot` is the React-blessed
 * way to keep the client's first paint identical to the server, correcting
 * to the real preference immediately after — safe by construction, at the
 * cost of a one-frame-late correction for users who actually have reduced
 * motion enabled.
 *
 * Use this for structural/behavioral decisions Framer's global
 * `<MotionConfig reducedMotion="user">` can't cover (plain CSS animations,
 * imperative libraries, initial values). For Framer Motion transform
 * animations (x/y/scale/rotate), prefer `MotionConfig` — it suppresses them
 * safely without needing to branch on render output at all.
 */
export function useReducedMotionSafe() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
