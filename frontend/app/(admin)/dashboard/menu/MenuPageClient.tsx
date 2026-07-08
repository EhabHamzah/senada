"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AppIcon } from "@/components/ui/AppIcon";
import { ICONS } from "@/lib/icons";
import { DataTable } from "@/components/admin/DataTable";
import { ProductFormModal } from "@/components/admin/ProductFormModal";
import { CoffeeProduct } from "@/lib/types";
import { deleteProductAction } from "@/lib/db/actions";

interface MenuPageClientProps {
  products: CoffeeProduct[];
}

/**
 * Client Component terpisah dari page.tsx (Server Component) karena
 * butuh state interaktif (modal buka/tutup). Data produk DATANG dari
 * prop `products` (di-fetch server-side di page.tsx) -- komponen ini
 * SENGAJA tidak menyimpan salinan lokalnya sendiri di state, supaya
 * setelah `router.refresh()` dipanggil pasca create/update/delete,
 * Next.js re-fetch data server-side dan prop baru otomatis mengalir
 * ke sini tanpa perlu sinkronisasi manual dua sumber data.
 */
export function MenuPageClient({ products }: MenuPageClientProps) {
  const router = useRouter();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<CoffeeProduct | null>(
    null
  );

  const handleOpenCreate = () => {
    setEditingProduct(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (product: CoffeeProduct) => {
    setEditingProduct(product);
    setIsModalOpen(true);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setEditingProduct(null);
  };

  const handleModalSuccess = () => {
    setIsModalOpen(false);
    setEditingProduct(null);
    router.refresh();
  };

  /**
   * Konfirmasi native `window.confirm` SENGAJA dipakai (bukan modal
   * custom) -- ini aksi DESTRUKTIF PERMANEN ke database asli (beda
   * dari versi lama yang cuma hapus dari state React sementara), jadi
   * butuh jeda konfirmasi eksplisit sebelum eksekusi.
   */
  async function handleDelete(id: string) {
    const product = products.find((p) => p.id === id);
    const confirmed = window.confirm(
      `Hapus "${product?.name ?? "produk ini"}" secara permanen dari database? Aksi ini tidak bisa dibatalkan.`
    );
    if (!confirmed) return;

    try {
      await deleteProductAction(id);
      router.refresh();
    } catch (error) {
      console.error("Gagal hapus produk:", error);
      window.alert("Gagal menghapus produk. Coba lagi.");
    }
  }

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl">Menu Kopi</h1>
          <p className="mt-1 font-body text-sm text-ink/60 dark:text-cream/60">
            {products.length} produk terdaftar.
          </p>
        </div>
        <button
          onClick={handleOpenCreate}
          className="flex items-center gap-2 rounded-full bg-copper px-5 py-2.5 font-body text-sm font-medium text-ink shadow-[0_0_20px_-5px_rgba(201,131,74,0.6)]"
        >
          <AppIcon icon={ICONS.plus} width={16} />
          Tambah Produk
        </button>
      </div>

      <DataTable data={products} onDelete={handleDelete} onEdit={handleOpenEdit} />

      <ProductFormModal
        product={editingProduct}
        isOpen={isModalOpen}
        onClose={handleModalClose}
        onSuccess={handleModalSuccess}
      />
    </div>
  );
}
