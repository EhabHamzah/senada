"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { ParallaxImage } from "@/components/reactbits/ParallaxImage";
import { FadeInWhenVisible } from "@/components/reactbits/FadeInWhenVisible";

export function CtaSection() {
  const router = useRouter();

  return (
    <section className="relative overflow-hidden py-16 sm:py-24">
      <ParallaxImage strength={40}>
        <Image
          src="/landing/cta-bg.png"
          alt=""
          fill
          aria-hidden
          className="object-cover"
          sizes="100vw"
        />
      </ParallaxImage>
      <div className="absolute inset-0 bg-ink/70" />

      <FadeInWhenVisible className="relative mx-auto max-w-2xl px-6 text-center text-cream">
        <p className="font-display text-base uppercase tracking-[0.2em] text-copper">
          Siap Mencoba?
        </p>
        <h2 className="mt-3 font-display text-4xl font-bold">
          Pesan Biji Kopi Favorit Kamu Hari Ini
        </h2>
        <p className="mt-4 font-body text-base text-cream/70">
          Gratis ongkir untuk pembelian pertama di area Balikpapan.
        </p>
        <div className="mt-8 flex justify-center">
          <button
            onClick={() => router.push("/catalog")}
            className="rounded-lg bg-copper px-8 py-3 font-body text-sm font-medium text-ink transition-colors hover:bg-copper/90"
          >
            Mulai Belanja
          </button>
        </div>
      </FadeInWhenVisible>
    </section>
  );
}
