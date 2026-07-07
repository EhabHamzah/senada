"use client";

import { useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface ParallaxImageProps {
  children: ReactNode;
  /** Seberapa jauh pergeseran parallax dalam px. Default 60 -- halus,
   * tidak berlebihan. Nilai lebih besar = efek lebih dramatis. */
  strength?: number;
}

/**
 * Bikin gambar di dalamnya bergerak SEDIKIT lebih lambat/cepat dari
 * kecepatan scroll normal -- ilusi depth klasik ("parallax"). Dipakai
 * membungkus <Image> di AboutSection, WhyChooseSection, CtaSection.
 *
 * Konten anak WAJIB gambar dengan `fill` (posisi absolute, ukurannya
 * ikut parent) supaya translateY tidak bikin gambar "lepas" dari
 * frame container-nya -- container harus overflow-hidden (biasanya
 * sudah ada di pembungkus aspect-ratio div).
 */
export function ParallaxImage({ children, strength = 60 }: ParallaxImageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [-strength, strength]);

  return (
    <div ref={ref} className="absolute inset-0 overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-[-10%]">
        {children}
      </motion.div>
    </div>
  );
}
