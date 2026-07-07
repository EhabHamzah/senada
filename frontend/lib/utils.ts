import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Menggabungkan className secara aman: clsx menangani kondisi
 * boolean/undefined, tailwind-merge menghapus konflik utility
 * (mis. "px-4" vs "px-6") agar override className selalu menang.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatIdr(amount: number): string {
  return `Rp ${amount.toLocaleString("id-ID")}`;
}
