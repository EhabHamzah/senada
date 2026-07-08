import { ProductGrid } from "@/components/customer/ProductGrid";
import { getAllProducts } from "@/lib/db/queries";

export const metadata = {
  title: "Katalog — Senada",
};

export default async function CatalogPage() {
  const coffeeProducts = await getAllProducts();

  return (
    <main className="mx-auto max-w-6xl px-6 py-16">
      <p className="font-display text-base uppercase tracking-[0.2em] text-copper">
        Seluruh Koleksi
      </p>
      <h1 className="mt-2 font-display text-4xl font-bold">Katalog Biji Kopi</h1>
      <p className="mt-3 max-w-lg font-body text-base text-ink/60 dark:text-cream/60">
        {coffeeProducts.length} single origin tersedia saat ini, disortir
        berdasarkan hasil sangrai terbaru.
      </p>

      <div className="mt-12">
        <ProductGrid products={coffeeProducts} />
      </div>
    </main>
  );
}
