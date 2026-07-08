"use client";

import { useCallback, useEffect } from "react";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import { RevealText } from "@/components/reactbits/RevealText";
import { AppIcon } from "@/components/ui/AppIcon";
import { ICONS } from "@/lib/icons";
import { heroSlides } from "@/lib/heroSlides";

const AUTO_ADVANCE_MS = 6000;
const SWIPE_THRESHOLD_PX = 80;

/**
 * Hero carousel: background, eyebrow, heading, dan subtext berganti tiap
 * slide. Bisa dinavigasi 3 cara — panah kiri/kanan, swipe/drag langsung
 * di background, atau klik dot indikator. Auto-advance tiap 6 detik,
 * reset timer-nya tiap kali user navigasi manual (supaya tidak "rebutan"
 * sama input user).
 *
 * Animasi teks (RevealText) di-retrigger tiap ganti slide lewat trik
 * `key={slide.id}` di wrapper-nya — remount penuh subtree itu, sehingga
 * whileInView Framer Motion jalan lagi dari awal (bukan cuma sekali
 * seumur hidup komponen seperti perilaku default-nya).
 */
export function Hero() {
  const router = useRouter();
  const [index, setIndex] = useState(0);
  const slide = heroSlides[index];

  const goTo = useCallback((next: number) => {
    const total = heroSlides.length;
    setIndex(((next % total) + total) % total);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % heroSlides.length);
    }, AUTO_ADVANCE_MS);
    return () => clearInterval(timer);
  }, [index]);

  function handleDragEnd(_event: unknown, info: PanInfo) {
    if (info.offset.x < -SWIPE_THRESHOLD_PX) {
      goTo(index + 1);
    } else if (info.offset.x > SWIPE_THRESHOLD_PX) {
      goTo(index - 1);
    }
  }

  return (
    <section className="relative flex min-h-[85vh] min-h-[85dvh] items-center overflow-hidden">
      {/* Background crossfade antar slide */}
      <AnimatePresence>
        <motion.div
          key={slide.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <Image
            src={slide.imageUrl}
            alt=""
            fill
            priority={index === 0}
            aria-hidden
            className="object-cover"
            sizes="100vw"
          />
        </motion.div>
      </AnimatePresence>

      {/* Overlay gelap supaya teks tetap terbaca di atas foto — teks di
          section ini SENGAJA fixed cream/copper (bukan ink/cream yang
          ikut theme toggle), karena background-nya selalu foto gelap
          terlepas dari light/dark mode aktif. */}
      <div className="absolute inset-0 bg-gradient-to-b from-ink/75 via-ink/55 to-ink/85" />

      {/* Layer swipe/drag — transparan, menutupi seluruh section supaya
          bisa di-swipe dari mana saja. z-index sengaja DI BAWAH tombol
          & panah (yang punya z lebih tinggi) supaya klik di elemen
          interaktif itu tidak ketutup layer drag ini. */}
      <motion.div
        className="absolute inset-0 z-10 cursor-grab active:cursor-grabbing"
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.15}
        dragMomentum={false}
        onDragEnd={handleDragEnd}
      />

      <button
        onClick={() => goTo(index - 1)}
        aria-label="Slide sebelumnya"
        className="absolute left-4 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-cream/25 bg-ink/30 text-cream backdrop-blur-sm transition-colors hover:bg-ink/50 sm:flex sm:left-8"
      >
        <AppIcon icon={ICONS.chevronLeft} width={20} />
      </button>
      <button
        onClick={() => goTo(index + 1)}
        aria-label="Slide berikutnya"
        className="absolute right-4 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-cream/25 bg-ink/30 text-cream backdrop-blur-sm transition-colors hover:bg-ink/50 sm:flex sm:right-8"
      >
        <AppIcon icon={ICONS.chevronRight} width={20} />
      </button>

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6">
        {/* pointer-events-none supaya swipe di atas teks tetap tembus ke
            layer drag di bawahnya; tombol CTA di luar wrapper ini
            (pointer-events-auto sendiri) tetap bisa diklik normal */}
        <div key={slide.id} className="pointer-events-none max-w-2xl">
          <div className="mb-5 flex items-center gap-3">
            <p className="font-display text-lg uppercase tracking-[0.3em] text-copper">
              {slide.eyebrow}
            </p>
          </div>

          <h1 className="font-display text-4xl font-bold leading-[1.1] text-cream sm:text-5xl md:text-6xl lg:text-7xl">
            <RevealText text={slide.headingLines[0]} trigger="mount" />
            <br />
            <RevealText text={slide.headingLines[1]} delay={0.25} trigger="mount" />
          </h1>

          <p className="mt-6 max-w-md font-body text-base leading-relaxed text-cream/75">
            {slide.subtext}
          </p>
        </div>

        <div className="pointer-events-auto mt-10 flex flex-wrap items-center gap-4">
          <button
            onClick={() => router.push("/catalog")}
            className="flex items-center gap-1.5 rounded-lg bg-copper px-8 py-3 font-body text-sm font-medium text-ink transition-colors hover:bg-copper/90"
          >
            Jelajahi Katalog
            <AppIcon icon={ICONS.chevronRight} width={16} />
          </button>
          <Link
            href="/#about"
            className="flex items-center gap-1.5 rounded-lg border border-cream/30 bg-ink/40 px-8 py-3 font-body text-sm font-medium text-cream backdrop-blur-sm transition-colors hover:bg-ink/60"
          >
            Cerita Kami
            <AppIcon icon={ICONS.chevronRight} width={16} />
          </Link>
        </div>
      </div>

      {/* Dot indikator */}
      <div className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 gap-2">
        {heroSlides.map((s, i) => (
          <button
            key={s.id}
            onClick={() => goTo(i)}
            aria-label={`Ke slide ${i + 1}`}
            aria-current={i === index}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === index ? "w-6 bg-copper" : "w-1.5 bg-cream/40 hover:bg-cream/60"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
