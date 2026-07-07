"use client";

import Link from "next/link";
import { AppIcon } from "@/components/ui/AppIcon";
import { ICONS } from "@/lib/icons";
import { useCartStore, useCartSubtotal } from "@/lib/store/cartStore";
import { formatIdr } from "@/lib/utils";
import { CartItemRow } from "./CartItemRow";

/**
 * Dipisah dari `page.tsx` (Server Component) karena butuh baca state
 * client (`useCartStore`) — Next.js tidak mengizinkan `export const
 * metadata` di file yang punya `"use client"`.
 *
 * Catatan UX yang disengaja: karena cart di-persist lewat `localStorage`
 * dengan `skipHydration: true` (lihat `lib/store/cartStore.ts`), render
 * pertama SELALU menunjukkan cart kosong sesaat — bahkan untuk user yang
 * sebelumnya sudah isi cart — baru terisi begitu `rehydrate()` selesai di
 * `useEffect`. Ini trade-off yang sengaja diambil supaya tidak ada
 * hydration mismatch (lihat komentar lengkap di `cartStore.ts`), bukan
 * bug. Kedipan ini biasanya cuma sepersekian detik.
 */
export function CartView() {
  const items = useCartStore((state) => state.items);
  const clearCart = useCartStore((state) => state.clearCart);
  const subtotal = useCartSubtotal();

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center py-16 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-copper/10 text-copper">
          <AppIcon icon={ICONS.shoppingBag} width={28} />
        </div>
        <h1 className="mt-6 font-display text-3xl font-bold">
          Keranjang kamu masih kosong
        </h1>
        <p className="mt-3 font-body text-sm text-ink/60 dark:text-cream/60">
          Belum ada biji kopi yang ditambahkan. Jelajahi katalog untuk mulai
          memilih.
        </p>
        <Link
          href="/catalog"
          className="mt-6 rounded-full bg-copper px-6 py-2.5 font-body text-sm font-medium text-ink"
        >
          Lihat Katalog
        </Link>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="font-display text-3xl font-bold">Keranjang</h1>
        <button
          onClick={clearCart}
          className="font-body text-xs text-ink/50 underline-offset-4 hover:underline dark:text-cream/50"
        >
          Kosongkan keranjang
        </button>
      </div>

      <div className="rounded-2xl border border-copper/15 px-5">
        {items.map((item) => (
          <CartItemRow key={item.product.id} item={item} />
        ))}
      </div>

      <div className="mt-6 flex items-center justify-between rounded-2xl border border-copper/15 p-5">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-ink/50 dark:text-cream/50">
            Subtotal
          </p>
          <p className="font-display text-2xl">{formatIdr(subtotal)}</p>
        </div>
        {/* Checkout belum terhubung ke pembayaran/backend asli — lihat
            frontend/README.md bagian Roadmap. Tombol ini sengaja
            di-disable dulu daripada berpura-pura sudah berfungsi. */}
        <button
          disabled
          title="Checkout belum tersedia — belum ada backend/payment gateway"
          className="cursor-not-allowed rounded-full bg-copper/40 px-6 py-3 font-body text-sm font-medium text-ink/60"
        >
          Checkout (Segera Hadir)
        </button>
      </div>
    </div>
  );
}
