"use client";

import { useState } from "react";
import { AppIcon } from "@/components/ui/AppIcon";
import { ICONS } from "@/lib/icons";
import { DataTable } from "@/components/admin/DataTable";
import { coffeeProducts as initialData } from "@/lib/data";
import { CoffeeProduct } from "@/lib/types";

/**
 * Create/Update belum diimplementasikan — baru Delete (client-side,
 * belum persist ke database). Lihat README.md bagian "Roadmap".
 */
export default function MenuPage() {
  const [products, setProducts] = useState<CoffeeProduct[]>(initialData);

  const handleDelete = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  const handleEdit = (product: CoffeeProduct) => {
    // TODO: buka modal form edit — belum diimplementasikan
    console.log("edit", product.id);
  };

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl">Menu Kopi</h1>
          <p className="mt-1 font-body text-sm text-ink/60 dark:text-cream/60">
            {products.length} produk terdaftar.
          </p>
        </div>
        <button className="flex items-center gap-2 rounded-full bg-copper px-5 py-2.5 font-body text-sm font-medium text-ink shadow-[0_0_20px_-5px_rgba(201,131,74,0.6)]">
          <AppIcon icon={ICONS.plus} width={16} />
          Tambah Produk
        </button>
      </div>
      <DataTable data={products} onDelete={handleDelete} onEdit={handleEdit} />
    </div>
  );
}
