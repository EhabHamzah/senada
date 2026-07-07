"use client";

import { useState } from "react";
import { CoffeeProduct } from "@/lib/types";
import { useCartStore } from "@/lib/store/cartStore";

interface AddToCartButtonProps {
  product: CoffeeProduct;
}

/**
 * Dulu komponen ini terima prop `onAdd` kosong (menunggu state management
 * cart dibuat). Sekarang implementasinya sudah ada (`useCartStore`), jadi
 * pola callback injection dihapus — konsumsi store Zustand langsung di
 * sini justru lebih clean, karena Zustand memang didesain diakses dari
 * mana saja tanpa perlu Provider/prop drilling seperti Context.
 */
export function AddToCartButton({ product }: AddToCartButtonProps) {
  const addItem = useCartStore((state) => state.addItem);
  const [justAdded, setJustAdded] = useState(false);
  const isOutOfStock = product.stock === 0;

  const handleClick = () => {
    if (isOutOfStock) return;
    addItem(product);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1500);
  };

  return (
    <button
      onClick={handleClick}
      disabled={isOutOfStock}
      className="rounded-full bg-ink px-4 py-2 font-body text-sm text-cream transition-all hover:bg-ember disabled:cursor-not-allowed disabled:opacity-40 dark:bg-cream dark:text-ink"
    >
      {isOutOfStock ? "Habis" : justAdded ? "Ditambahkan ✓" : "Add to Cart"}
    </button>
  );
}
