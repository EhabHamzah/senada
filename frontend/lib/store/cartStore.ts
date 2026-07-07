import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { CartItem, CoffeeProduct } from "@/lib/types";

interface CartState {
  items: CartItem[];
  addItem: (product: CoffeeProduct, quantity?: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
}

/**
 * PENTING soal SSR: `skipHydration: true` sengaja dipasang di sini.
 *
 * Tanpa ini, `persist` middleware akan langsung baca `localStorage` saat
 * store dibuat — tapi store ini juga ikut ter-render di server (SSR untuk
 * Client Component tetap jalan di Next.js), padahal `localStorage` tidak
 * ada di server. Hasilnya: state awal server (`items: []`) beda dari
 * state awal client (isi asli dari localStorage) begitu hydration jalan
 * → persis pola bug hydration mismatch yang sudah 2x ditemukan di
 * `ThemeProvider` dan `RevealText`.
 *
 * Solusi: matikan auto-hydrate (`skipHydration: true`), lalu panggil
 * `useCartStore.persist.rehydrate()` secara manual di `useEffect` lewat
 * komponen `CartHydration` (lihat `components/customer/CartHydration.tsx`).
 * Efeknya: render pertama client SELALU sama dengan server (`items: []`),
 * baru re-render normal (bukan hydration diff) setelah `rehydrate()`
 * selesai di client.
 */
export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (product, quantity = 1) => {
        set((state) => {
          const existing = state.items.find(
            (item) => item.product.id === product.id
          );

          if (existing) {
            return {
              items: state.items.map((item) =>
                item.product.id === product.id
                  ? { ...item, quantity: item.quantity + quantity }
                  : item
              ),
            };
          }

          return { items: [...state.items, { product, quantity }] };
        });
      },

      removeItem: (productId) => {
        set((state) => ({
          items: state.items.filter((item) => item.product.id !== productId),
        }));
      },

      updateQuantity: (productId, quantity) => {
        // Guard: quantity 0 atau negatif dianggap "hapus item", bukan
        // menyimpan quantity invalid di state.
        if (quantity <= 0) {
          get().removeItem(productId);
          return;
        }

        set((state) => ({
          items: state.items.map((item) =>
            item.product.id === productId ? { ...item, quantity } : item
          ),
        }));
      },

      clearCart: () => set({ items: [] }),
    }),
    {
      name: "senada-cart",
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
    }
  )
);

/**
 * Selector turunan (bukan disimpan sebagai state terpisah) supaya total
 * item & subtotal tidak pernah out-of-sync dengan `items` — dihitung
 * ulang tiap kali dipanggil, bukan di-cache manual.
 */
export function useCartTotalItems(): number {
  return useCartStore((state) =>
    state.items.reduce((sum, item) => sum + item.quantity, 0)
  );
}

export function useCartSubtotal(): number {
  return useCartStore((state) =>
    state.items.reduce(
      (sum, item) => sum + item.product.pricePerBagIdr * item.quantity,
      0
    )
  );
}
