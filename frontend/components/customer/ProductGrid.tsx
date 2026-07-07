import { CoffeeProduct } from "@/lib/types";
import { CoffeeCard } from "./CoffeeCard";

interface ProductGridProps {
  products: CoffeeProduct[];
}

export function ProductGrid({ products }: ProductGridProps) {
  if (products.length === 0) {
    return (
      <p className="py-16 text-center font-body text-sm text-ink/50 dark:text-cream/50">
        Belum ada produk untuk ditampilkan.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((product) => (
        <CoffeeCard key={product.id} product={product} />
      ))}
    </div>
  );
}
