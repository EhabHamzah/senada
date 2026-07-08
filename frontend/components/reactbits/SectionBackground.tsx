import type { ReactNode } from "react";

interface SectionBackgroundProps {
  children: ReactNode;
}

/**
 * Pengganti StackSection setelah efek sticky/overlapping-scroll-nya
 * terbukti bermasalah di section berkonten panjang (grid kartu produk,
 * galeri, dst) -- konten di bawah lipatan kepotong/ketutup sebelum
 * sempat kelihatan atau diklik user (dilaporkan berulang: Services,
 * About, Menu, WhyChoose).
 *
 * Komponen ini SENGAJA cuma background solid + pattern tekstur biji
 * kopi (yang tadinya nempel di StackSection) TANPA position:sticky
 * atau scale/opacity berbasis scroll -- section jadi scroll normal
 * biasa, tapi visual textur-nya tetap dipertahankan.
 */
export function SectionBackground({ children }: SectionBackgroundProps) {
  return (
    <div className="relative bg-cream dark:bg-ink">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.18] dark:opacity-[0.12]"
        style={{
          backgroundImage: "url(/landing/pattern-texture.svg)",
          backgroundRepeat: "repeat",
          backgroundSize: "240px 240px",
        }}
      />
      <div className="relative">{children}</div>
    </div>
  );
}
