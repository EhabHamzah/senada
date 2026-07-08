"use client";

import { useState } from "react";
import Link from "next/link";
import { AppIcon } from "@/components/ui/AppIcon";
import { ICONS } from "@/lib/icons";
import { useCartStore, useCartSubtotal } from "@/lib/store/cartStore";
import { formatIdr } from "@/lib/utils";
import { buildOrderWhatsAppUrl } from "@/lib/whatsapp";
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
  const [note, setNote] = useState("");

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

  /**
   * `window.location.origin` sebelumnya dipakai untuk nyisipin link
   * foto produk ke pesan WhatsApp -- itu sudah dihapus dari
   * `buildOrderWhatsAppUrl` (lihat lib/whatsapp.ts), jadi tidak
   * dibutuhkan lagi di sini.
   */
  function handleOrderViaWhatsApp() {
    const url = buildOrderWhatsAppUrl(items, note);
    window.open(url, "_blank", "noopener,noreferrer");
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

      <div className="mt-6 rounded-2xl border border-copper/15 p-5">
        <label
          htmlFor="order-note"
          className="block font-body text-xs uppercase tracking-wider text-ink/50 dark:text-cream/50"
        >
          Catatan (opsional — alamat, waktu pengiriman, dll)
        </label>
        <textarea
          id="order-note"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          rows={2}
          placeholder="Contoh: Kirim ke Jl. Contoh No. 1, Balikpapan. Tolong dikirim sore hari."
          className="mt-2 w-full resize-none rounded-xl border border-copper/25 bg-transparent px-3 py-2 font-body text-sm outline-none focus:border-copper"
        />
      </div>

      <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-copper/15 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-body text-xs uppercase tracking-wider text-ink/50 dark:text-cream/50">
            Subtotal
          </p>
          <p className="font-display text-2xl">{formatIdr(subtotal)}</p>
        </div>
        {/*
         * PENTING (jujur soal batasan): ini BUKAN checkout/payment
         * sungguhan -- cuma generate link WhatsApp berisi ringkasan
         * pesanan (termasuk LINK ke foto produk, karena wa.me tidak
         * bisa attach foto otomatis). Pembayaran & konfirmasi masih
         * manual lewat chat WhatsApp dengan admin. Lihat roadmap di
         * frontend/README.md untuk status checkout otomatis sungguhan.
         */}
        <button
          onClick={handleOrderViaWhatsApp}
          className="flex items-center justify-center gap-2 rounded-lg bg-[#25D366] px-6 py-3 font-body text-sm font-semibold text-white transition-colors hover:bg-[#1FAE54]"
        >
          <AppIcon icon={ICONS.messageCircle} width={18} />
          Pesan via WhatsApp
        </button>
      </div>
    </div>
  );
}
