"use client";

import { AppIcon } from "@/components/ui/AppIcon";
import { ICONS } from "@/lib/icons";
import { useTheme } from "@/providers/ThemeProvider";

export function ThemeToggle() {
  const { toggleTheme } = useTheme();

  return (
    // Bug hydration dihindari dengan sengaja: kalau icon dipilih via
    // `theme === "dark" ? <Sun/> : <Moon/>`, hasil render server
    // (selalu default "light") bisa beda dari client (nilai asli dari
    // localStorage) → React akan melempar hydration mismatch error
    // karena strukturnya beda, bukan cuma teks/atribut.
    // Solusi: render KEDUA icon selalu, sembunyikan salah satu murni
    // lewat CSS `dark:` variant. Kelas "dark" di <html> sudah pasti
    // konsisten antara server & first client paint (diatur oleh
    // inline script no-FOUC di layout.tsx sebelum hydration), jadi
    // aman dari mismatch. aria-label dibuat netral untuk alasan sama.
    <button
      onClick={toggleTheme}
      aria-label="Ganti mode tampilan"
      className="flex h-9 w-9 items-center justify-center rounded-full border border-copper/25 text-copper transition-colors hover:bg-copper/10"
    >
      <AppIcon icon={ICONS.sun} width={16} className="hidden dark:block" />
      <AppIcon icon={ICONS.moon} width={16} className="block dark:hidden" />
    </button>
  );
}
