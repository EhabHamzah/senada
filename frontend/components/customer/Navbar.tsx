import Link from "next/link";
import { AppIcon } from "@/components/ui/AppIcon";
import { ICONS } from "@/lib/icons";
import { ThemeToggle } from "./ThemeToggle";
import { CartLink } from "./CartLink";
import { NavDropdown } from "./NavDropdown";

/**
 * Link navbar dibagi 2 kelompok:
 * - Tampil langsung: yang paling penting buat konversi/navigasi utama
 *   (Katalog, Tentang Kami, Kontak).
 * - Masuk dropdown "Lainnya": section pendukung/marketing yang tidak
 *   krusial buat selalu terlihat (Menu unggulan, Keunggulan, Testimoni,
 *   Galeri, Jurnal).
 *
 * Semua href "/#id" adalah anchor ke section di landing page ("/"),
 * lihat id aslinya di masing-masing file section.
 */
const MORE_LINKS = [
  { href: "/#menu", label: "Menu" },
  { href: "/#keunggulan", label: "Kenapa Senada" },
  { href: "/#testimoni", label: "Testimoni" },
  { href: "/#galeri", label: "Galeri" },
  { href: "/#jurnal", label: "Jurnal" },
];

/**
 * Navbar SENGAJA selalu dark (bg-ink, bukan ikut theme toggle) — matching
 * referensi visual dan konsisten dengan TopBar di atasnya yang juga
 * selalu dark. Beda dari sebagian besar halaman lain yang ikut
 * light/dark mode.
 */
export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-copper/10 bg-ink">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2 font-display text-lg font-bold text-copper"
        >
          <AppIcon icon={ICONS.coffee} width={20} />
          Senada
        </Link>

        <nav className="hidden gap-6 font-body text-xs font-semibold uppercase tracking-wide text-cream sm:flex">
          <Link href="/catalog" className="transition-colors hover:text-copper">
            Katalog
          </Link>
          <Link href="/#about" className="transition-colors hover:text-copper">
            Tentang Kami
          </Link>
          <Link href="/#kontak" className="transition-colors hover:text-copper">
            Kontak
          </Link>
          <NavDropdown label="Lainnya" items={MORE_LINKS} />
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <ThemeToggle />
          <CartLink />
          <Link
            href="/catalog"
            className="hidden rounded-lg bg-copper px-5 py-2.5 font-body text-sm font-semibold text-ink transition-colors hover:bg-copper/90 sm:block"
          >
            Pesan Sekarang
          </Link>
        </div>
      </div>
    </header>
  );
}
