"use client";

import Link from "next/link";
import { AppIcon } from "@/components/ui/AppIcon";
import { ICONS } from "@/lib/icons";
import { useCartTotalItems } from "@/lib/store/cartStore";

/**
 * Dipisah jadi komponen kecil sendiri (bukan bikin `Navbar` jadi
 * `"use client"` seluruhnya) supaya RSC boundary tetap sedalam mungkin —
 * cuma bagian yang benar-benar butuh state client yang jadi Client
 * Component, sisanya Navbar tetap Server Component.
 */
export function CartLink() {
  const totalItems = useCartTotalItems();

  return (
    <Link
      href="/cart"
      aria-label={`Buka keranjang${totalItems > 0 ? `, ${totalItems} item` : ""}`}
      className="relative flex h-9 w-9 items-center justify-center rounded-full border border-copper/25 text-copper transition-colors hover:bg-copper/10"
    >
      <AppIcon icon={ICONS.shoppingBag} width={16} />
      {totalItems > 0 && (
        <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-copper px-1 font-mono text-[10px] font-medium text-ink">
          {totalItems}
        </span>
      )}
    </Link>
  );
}
