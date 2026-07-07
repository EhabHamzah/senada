"use client";

import { AppIcon } from "@/components/ui/AppIcon";
import { ICONS } from "@/lib/icons";
import { CoffeeProduct } from "@/lib/types";
import { formatIdr } from "@/lib/utils";

interface DataTableProps {
  data: CoffeeProduct[];
  onEdit?: (product: CoffeeProduct) => void;
  onDelete?: (id: string) => void;
}

export function DataTable({ data, onEdit, onDelete }: DataTableProps) {
  if (data.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-copper/25 py-16 text-center font-body text-sm text-ink/50 dark:text-cream/50">
        Belum ada produk. Tambahkan menu kopi pertama kamu.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-2xl border border-copper/15">
      <table className="w-full text-left font-body text-sm">
        <thead>
          <tr className="border-b border-copper/15 bg-copper/5 font-mono text-xs uppercase tracking-wider text-copper">
            <th className="px-5 py-3">Nama</th>
            <th className="px-5 py-3">Origin</th>
            <th className="px-5 py-3">Roast</th>
            <th className="px-5 py-3">Harga</th>
            <th className="px-5 py-3">Stok</th>
            <th className="px-5 py-3 text-right">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {data.map((product) => (
            <tr
              key={product.id}
              className="border-b border-copper/10 last:border-0 hover:bg-copper/[0.03]"
            >
              <td className="px-5 py-3 font-medium">{product.name}</td>
              <td className="px-5 py-3 text-ink/70 dark:text-cream/70">
                {product.origin.region}
              </td>
              <td className="px-5 py-3 capitalize">{product.roastLevel}</td>
              <td className="px-5 py-3 font-mono">
                {formatIdr(product.pricePerBagIdr)}
              </td>
              <td className="px-5 py-3">
                <span
                  className={`rounded-full px-2 py-0.5 font-mono text-xs ${
                    product.stock > 10
                      ? "bg-moss/15 text-moss"
                      : product.stock > 0
                        ? "bg-copper/15 text-copper"
                        : "bg-ember/15 text-ember"
                  }`}
                >
                  {product.stock}
                </span>
              </td>
              <td className="px-5 py-3">
                <div className="flex justify-end gap-2">
                  <button
                    onClick={() => onEdit?.(product)}
                    className="rounded-lg p-1.5 text-ink/50 hover:bg-copper/10 hover:text-copper dark:text-cream/50"
                    aria-label={`Edit ${product.name}`}
                  >
                    <AppIcon icon={ICONS.pencil} width={16} />
                  </button>
                  <button
                    onClick={() => onDelete?.(product.id)}
                    className="rounded-lg p-1.5 text-ink/50 hover:bg-red-500/10 hover:text-red-500 dark:text-cream/50"
                    aria-label={`Hapus ${product.name}`}
                  >
                    <AppIcon icon={ICONS.trash2} width={16} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
