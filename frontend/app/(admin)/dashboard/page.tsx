import { AppIcon } from "@/components/ui/AppIcon";
import { ICONS } from "@/lib/icons";
import { coffeeProducts } from "@/lib/data";
import { formatIdr } from "@/lib/utils";
import { GlowProgress } from "@/components/reactbits/GlowProgress";

export const metadata = {
  title: "Overview — Atelier Admin",
};

export default function DashboardPage() {
  const totalStock = coffeeProducts.reduce((sum, p) => sum + p.stock, 0);
  const totalValue = coffeeProducts.reduce(
    (sum, p) => sum + p.stock * p.pricePerBagIdr,
    0
  );
  const outOfStockCount = coffeeProducts.filter((p) => p.stock === 0).length;

  const stats = [
    { label: "Total SKU", value: coffeeProducts.length, icon: ICONS.coffee },
    { label: "Stok Tersedia", value: `${totalStock} bag`, icon: ICONS.shoppingBag },
    { label: "Nilai Inventori", value: formatIdr(totalValue), icon: ICONS.trendingUp },
  ];

  return (
    <div>
      <h1 className="font-display text-3xl">Overview</h1>
      <p className="mt-1 font-body text-sm text-ink/60 dark:text-cream/60">
        Ringkasan inventori menu kopi kamu.
      </p>

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {stats.map(({ label, value, icon }) => (
          <div
            key={label}
            className="rounded-2xl border border-copper/15 p-5"
          >
            <AppIcon icon={icon} width={18} className="text-copper" />
            <p className="mt-3 font-display text-2xl">{value}</p>
            <p className="font-mono text-xs uppercase tracking-wider text-ink/50 dark:text-cream/50">
              {label}
            </p>
          </div>
        ))}
      </div>

      {outOfStockCount > 0 && (
        <div className="mt-8 rounded-2xl border border-ember/30 bg-ember/5 p-5">
          <p className="font-body text-sm text-ember">
            {outOfStockCount} produk kehabisan stok. Perbarui di halaman Menu
            Kopi.
          </p>
        </div>
      )}

      <div className="mt-8 space-y-4 rounded-2xl border border-copper/15 p-6">
        <p className="font-mono text-xs uppercase tracking-wider text-copper">
          Level Stok per Produk
        </p>
        {coffeeProducts.map((product) => (
          <GlowProgress
            key={product.id}
            label={product.name}
            value={Math.min(100, (product.stock / 30) * 100)}
          />
        ))}
      </div>
    </div>
  );
}
