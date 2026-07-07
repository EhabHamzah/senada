"use client";

import { useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface StackSectionProps {
  children: ReactNode;
  /**
   * Urutan section di halaman (dari atas ke bawah). Section dengan
   * index lebih besar akan menutupi section sebelumnya secara visual
   * saat di-scroll -- WAJIB unik dan urut menaik sesuai posisi di JSX.
   */
  index: number;
}

/**
 * Pola "overlapping stacked sections": tiap section nempel (sticky) di
 * atas viewport, lalu section BERIKUTNYA scroll menutupinya dari bawah
 * -- menciptakan efek kartu bertumpuk. Section yang tertutup mengecil
 * (scale) dan meredup (opacity) sedikit, memberi ilusi kedalaman.
 *
 * Mekanismenya: `position: sticky` murni CSS (bukan JS) yang bikin
 * tiap section nempel di top:0 sampai section berikutnya "mendorongnya"
 * keluar secara visual (karena z-index section berikutnya lebih besar).
 * Framer Motion cuma nambahin scale/opacity berdasarkan seberapa jauh
 * section ini sudah "dilewati" scroll -- efek tambahan di atas mekanisme
 * sticky, bukan yang bikin stacking-nya sendiri.
 *
 * Background wrapper SENGAJA `bg-cream dark:bg-ink` (bukan transparan)
 * -- itu identik dengan background halaman biasa, jadi section yang
 * awalnya tidak punya bg sendiri (About, WhyChoose, dst) tetap kelihatan
 * SAMA seperti sebelumnya, tapi sekarang py sudah solid/opaque sehingga
 * bisa "menutupi" section di baliknya dengan benar (tidak transparan).
 */
export function StackSection({ children, index }: StackSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.6]);

  return (
    <div
      ref={ref}
      className="sticky top-0 overflow-hidden"
      style={{ zIndex: index }}
    >
      <motion.div
        style={{ scale, opacity }}
        className="relative origin-top rounded-t-[2.5rem] bg-cream shadow-[0_-25px_60px_-20px_rgba(0,0,0,0.35)] dark:bg-ink"
      >
        {/* Pattern texture halus -- di atas background solid, di bawah
            konten. Opacity rendah (5%) sengaja supaya cuma nambah
            "tekstur hidup", bukan jadi elemen visual yang mengganggu
            teks/gambar di atasnya. */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-t-[2.5rem] opacity-[0.18] dark:opacity-[0.12]"
          style={{
            backgroundImage: "url(/landing/pattern-texture.svg)",
            backgroundRepeat: "repeat",
            backgroundSize: "240px 240px",
          }}
        />
        <div className="relative">{children}</div>
      </motion.div>
    </div>
  );
}
