import { clsx, type ClassValue } from "clsx";

/** Thin className joiner — no Tailwind merge needed given our fixed token set. */
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}
