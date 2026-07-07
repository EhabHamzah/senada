"use client";

import { useEffect } from "react";
import { useCartStore } from "@/lib/store/cartStore";

/**
 * Tidak render apa-apa (`return null`) — satu-satunya tugasnya memicu
 * `rehydrate()` sekali setelah komponen mount di client. Dipasang di
 * root layout supaya cart ter-restore dari localStorage di halaman mana
 * pun yang pertama kali dibuka user.
 *
 * Kenapa bukan langsung di dalam `useCartStore` saat store dibuat? Karena
 * itu akan jalan lagi di server (SSR Client Component tetap dieksekusi di
 * server) dan `localStorage` tidak ada di sana. Lihat komentar lengkap di
 * `lib/store/cartStore.ts`.
 */
export function CartHydration() {
  useEffect(() => {
    useCartStore.persist.rehydrate();
  }, []);

  return null;
}
