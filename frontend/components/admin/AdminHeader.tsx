"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AppIcon } from "@/components/ui/AppIcon";
import { ICONS } from "@/lib/icons";

const PAGE_TITLES: Record<string, string> = {
  "/dashboard": "Overview",
  "/dashboard/menu": "Menu Kopi",
  "/dashboard/orders": "Pesanan",
  "/dashboard/settings": "Pengaturan",
};

function getPageTitle(pathname: string): string {
  return PAGE_TITLES[pathname] ?? "Dashboard";
}

const TODAY_FORMATTER = new Intl.DateTimeFormat("id-ID", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
});

/**
 * Topbar admin -- breadcrumb "Dashboard / <halaman>" + tanggal hari
 * ini + link "Lihat Toko" (buka landing page publik di tab baru).
 * Client Component karena butuh usePathname untuk breadcrumb dinamis.
 */
export function AdminHeader() {
  const pathname = usePathname();
  const pageTitle = getPageTitle(pathname);

  return (
    <header className="sticky top-0 z-10 flex items-center justify-between border-b border-copper/10 bg-cream/80 px-8 py-4 backdrop-blur-sm dark:bg-ink/80">
      <div>
        <p className="font-body text-[11px] uppercase tracking-wider text-ink/40 dark:text-cream/40">
          Dashboard / {pageTitle}
        </p>
        <h2 className="font-display text-lg">{pageTitle}</h2>
      </div>

      <div className="flex items-center gap-4">
        <span
          suppressHydrationWarning
          className="hidden font-body text-xs text-ink/40 dark:text-cream/40 sm:block"
        >
          {TODAY_FORMATTER.format(new Date())}
        </span>
        <Link
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 rounded-lg border border-copper/20 px-3 py-1.5 font-body text-xs text-ink/70 transition-colors hover:border-copper/40 hover:text-copper dark:text-cream/70"
        >
          <AppIcon icon={ICONS.eye} width={14} />
          Lihat Toko
        </Link>
      </div>
    </header>
  );
}
