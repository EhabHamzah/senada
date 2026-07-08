import { AppIcon } from "@/components/ui/AppIcon";
import { ICONS } from "@/lib/icons";
import { getAllProducts } from "@/lib/db/queries";
import { formatIdr } from "@/lib/utils";
import { getStockStatus, getStockPercentage } from "@/lib/inventory";

export const metadata = {
  title: "Overview — Senada Admin",
};

export default async function DashboardPage() {
  const coffeeProducts = await getAllProducts();

  const totalStock = coffeeProducts.reduce((sum, p) => sum + p.stock, 0);
  const totalValue = coffeeProducts.reduce(
    (sum, p) => sum + p.stock * p.pricePerBagIdr,
    0
  );

  const needsAttentionCount = coffeeProducts.filter(
    (p) => getStockStatus(p.stock).label !== "Aman"
  ).length;

  const stats = [
    { label: "Total SKU", value: coffeeProducts.length, icon: ICONS.coffee },
    { label: "Stok Tersedia", value: `${totalStock} bag`, icon: ICONS.shoppingBag },
    { label: "Nilai Inventori", value: formatIdr(totalValue), icon: ICONS.trendingUp },
  ];

  const sortedByStock = [...coffeeProducts].sort((a, b) => a.stock - b.stock);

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

      {needsAttentionCount > 0 && (
        <div className="mt-8 rounded-2xl border border-ember/30 bg-ember/5 p-5">
          <p className="font-body text-sm text-ember">
            {needsAttentionCount} produk butuh perhatian (stok menipis, kritis,
            atau habis) — lihat daftar di bawah, yang paling mendesak ada di
            paling atas.
          </p>
        </div>
      )}

      <div className="mt-8 space-y-1 rounded-2xl border border-copper/15 p-6">
        <div className="mb-4 flex items-center justify-between">
          <p className="font-mono text-xs uppercase tracking-wider text-copper">
            Level Stok per Produk
          </p>
          <div className="flex items-center gap-3 font-mono text-[10px] text-ink/40 dark:text-cream/40">
            <span className="flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-moss" /> Aman (≥15)
            </span>
            <span className="flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-copper" /> Menipis (5-14)
            </span>
            <span className="flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-ember" /> Kritis (1-4)
            </span>
          </div>
        </div>

        {sortedByStock.map((product) => {
          const status = getStockStatus(product.stock);
          const percentage = getStockPercentage(product.stock);

          return (
            <div
              key={product.id}
              className="flex items-center gap-4 border-b border-copper/5 py-3 last:border-0"
            >
              <div className="w-32 shrink-0 truncate font-body text-sm">
                {product.name}
              </div>

              <div className="flex-1">
                <div
                  role="progressbar"
                  aria-valuenow={percentage}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  className="h-1.5 w-full overflow-hidden rounded-full bg-copper/10"
                >
                  <div
                    className={`h-full rounded-full transition-all duration-700 ${status.barClass}`}
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>

              <span className="w-16 shrink-0 text-right font-mono text-xs text-ink/60 dark:text-cream/60">
                {product.stock} bag
              </span>

              <span
                className={`w-16 shrink-0 rounded-full px-2 py-0.5 text-center font-mono text-[10px] uppercase ${status.badgeClass}`}
              >
                {status.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
