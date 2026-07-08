"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { AppIcon } from "@/components/ui/AppIcon";
import { ICONS } from "@/lib/icons";
import { testimonials } from "@/lib/landingData";

export function TestimonialsSection() {
  const [index, setIndex] = useState(0);
  const current = testimonials[index];

  const goTo = (direction: 1 | -1) => {
    setIndex((prev) => (prev + direction + testimonials.length) % testimonials.length);
  };

  return (
    <section id="testimoni" className="bg-ink py-16 text-cream sm:py-24">
      <div className="mx-auto max-w-3xl px-6 text-center">
        <p className="font-display text-base uppercase tracking-[0.2em] text-copper">
          Kata Pelanggan
        </p>
        <h2 className="mt-3 font-display text-4xl font-bold">
          Apa Kata Mereka
        </h2>

        <div className="mt-10 min-h-[220px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.4 }}
            >
              <AppIcon
                icon={ICONS.quote}
                width={28}
                className="mx-auto text-copper/50"
              />
              <p className="mt-4 font-body text-lg leading-relaxed text-cream/80">
                {current.quote}
              </p>
              <div className="mt-6 flex items-center justify-center gap-3">
                <div className="relative h-12 w-12 overflow-hidden rounded-full">
                  <Image
                    src={current.avatarUrl}
                    alt={current.name}
                    fill
                    className="object-cover"
                    sizes="48px"
                  />
                </div>
                <div className="text-left">
                  <p className="font-display text-sm">{current.name}</p>
                  <p className="font-body text-xs text-copper">
                    {current.role}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-8 flex justify-center gap-3">
          <button
            onClick={() => goTo(-1)}
            aria-label="Testimoni sebelumnya"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-cream/20 hover:bg-cream/10"
          >
            <AppIcon icon={ICONS.chevronLeft} width={16} />
          </button>
          <button
            onClick={() => goTo(1)}
            aria-label="Testimoni berikutnya"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-cream/20 hover:bg-cream/10"
          >
            <AppIcon icon={ICONS.chevronRight} width={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
