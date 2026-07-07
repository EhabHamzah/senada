"use client";

import Image from "next/image";
import { AppIcon } from "@/components/ui/AppIcon";
import { ICONS } from "@/lib/icons";
import { CartItem } from "@/lib/types";
import { formatIdr } from "@/lib/utils";
import { useCartStore } from "@/lib/store/cartStore";

export function CartItemRow({ item }: { item: CartItem }) {
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const { product, quantity } = item;

  return (
    <div className="flex items-center gap-4 border-b border-copper/10 py-5 last:border-0">
      <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg">
        <Image
          src={product.imageUrl}
          alt={`Kemasan kopi ${product.name}`}
          fill
          className="object-cover"
          sizes="64px"
        />
      </div>

      <div className="min-w-0 flex-1">
        <h3 className="truncate font-display text-base">{product.name}</h3>
        <p className="font-mono text-xs text-ink/50 dark:text-cream/50">
          {formatIdr(product.pricePerBagIdr)} / bag
        </p>
      </div>

      <div className="flex items-center gap-1 rounded-full border border-copper/25">
        <button
          onClick={() => updateQuantity(product.id, quantity - 1)}
          aria-label={`Kurangi jumlah ${product.name}`}
          className="flex h-8 w-8 items-center justify-center text-copper hover:bg-copper/10 rounded-full"
        >
          <AppIcon icon={ICONS.minus} width={14} />
        </button>
        <span className="w-6 text-center font-mono text-sm">{quantity}</span>
        <button
          onClick={() => updateQuantity(product.id, quantity + 1)}
          disabled={quantity >= product.stock}
          aria-label={`Tambah jumlah ${product.name}`}
          className="flex h-8 w-8 items-center justify-center text-copper hover:bg-copper/10 rounded-full disabled:cursor-not-allowed disabled:opacity-30"
        >
          <AppIcon icon={ICONS.plus} width={14} />
        </button>
      </div>

      <span className="w-24 shrink-0 text-right font-display text-sm">
        {formatIdr(product.pricePerBagIdr * quantity)}
      </span>

      <button
        onClick={() => removeItem(product.id)}
        aria-label={`Hapus ${product.name} dari keranjang`}
        className="shrink-0 rounded-lg p-1.5 text-ink/40 hover:bg-red-500/10 hover:text-red-500 dark:text-cream/40"
      >
        <AppIcon icon={ICONS.trash2} width={16} />
      </button>
    </div>
  );
}
