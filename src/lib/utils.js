import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * A utility function to merge tailwind classes safely.
 * Standard in shadcn/ui and production Next.js/Vite apps.
 */
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}
