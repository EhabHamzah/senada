"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AppIcon } from "@/components/ui/AppIcon";
import { ICONS } from "@/lib/icons";
import { cn } from "@/lib/utils";
import { LogoutButton } from "./LogoutButton";

const navItems = [
  { href: "/dashboard", label: "Overview", icon: ICONS.layoutDashboard },
  { href: "/dashboard/menu", label: "Menu Kopi", icon: ICONS.coffee },
  { href: "/dashboard/orders", label: "Pesanan", icon: ICONS.shoppingBag },
  { href: "/dashboard/settings", label: "Pengaturan", icon: ICONS.settings },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="sticky top-0 flex h-screen w-64 flex-col border-r border-copper/15 bg-black/[0.02] p-6 dark:bg-white/[0.02]">
      <Link href="/dashboard" className="font-display text-xl font-bold text-copper">
        Atelier Admin
      </Link>

      <nav className="mt-10 flex flex-col gap-1">
        {navItems.map(({ href, label, icon }) => {
          const isActive = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-3 rounded-xl px-4 py-2.5 font-body text-sm transition-colors",
                isActive
                  ? "bg-copper/15 text-copper"
                  : "text-ink/60 hover:bg-copper/5 hover:text-ink dark:text-cream/60 dark:hover:text-cream"
              )}
            >
              <AppIcon icon={icon} width={18} />
              {label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto border-t border-copper/10 pt-4">
        <LogoutButton />
      </div>
    </aside>
  );
}
