"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface FadeInWhenVisibleProps {
  children: ReactNode;
  /** Delay stagger, berguna kalau dipakai berulang dalam satu grid/list. */
  delay?: number;
  className?: string;
}

/**
 * Wrapper reveal generik (fade + slide-up halus) untuk konten yang
 * SELAIN teks heading (yang sudah pakai RevealText) -- kartu grid,
 * gambar, list item, dsb. Dipakai berulang di ServicesSection,
 * GallerySection, JournalSection, WhyChooseSection point list.
 *
 * Beda dari RevealText: ini animasi elemen UTUH (bukan per-kata), jadi
 * cocok untuk card/image/block, bukan teks panjang.
 */
export function FadeInWhenVisible({
  children,
  delay = 0,
  className,
}: FadeInWhenVisibleProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
