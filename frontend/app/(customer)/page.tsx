import Link from "next/link";
import { Hero } from "@/components/customer/Hero";
import { ProductGrid } from "@/components/customer/ProductGrid";
import { getFeaturedProducts } from "@/lib/db/queries";
import { AboutSection } from "@/components/customer/landing/AboutSection";
import { ServicesSection } from "@/components/customer/landing/ServicesSection";
import { WhyChooseSection } from "@/components/customer/landing/WhyChooseSection";
import { GallerySection } from "@/components/customer/landing/GallerySection";
import { TestimonialsSection } from "@/components/customer/landing/TestimonialsSection";
import { StatsSection } from "@/components/customer/landing/StatsSection";
import { JournalSection } from "@/components/customer/landing/JournalSection";
import { CtaSection } from "@/components/customer/landing/CtaSection";
import { MapSection } from "@/components/customer/landing/MapSection";
import { SectionBackground } from "@/components/reactbits/SectionBackground";

/**
 * Semua section di bawah Hero dibungkus SectionBackground (bg solid +
 * pattern tekstur), BUKAN lagi StackSection -- efek sticky/overlapping-
 * scroll yang dipakai StackSection terbukti bermasalah di section
 * berkonten panjang (grid kartu produk/galeri/jurnal): konten di bawah
 * lipatan kepotong/ketutup sebelum sempat kelihatan atau diklik user.
 * Dilaporkan berulang kali (Services, About, Menu, WhyChoose) --
 * dilepas total dari semua section, bukan cuma yang dilaporkan,
 * karena pola masalahnya struktural (section berkonten panjang +
 * position:sticky), bukan kasus per-section.
 */
export default async function HomePage() {
  const featured = await getFeaturedProducts();

  return (
    <main>
      <Hero />

      <SectionBackground>
        <div className="py-12">
          <ServicesSection />
        </div>
      </SectionBackground>

      <SectionBackground>
        <AboutSection />
      </SectionBackground>

      {/* SENGAJA TIDAK pakai SectionBackground (gak ada pattern SVG di
          sini) -- background solid gelap (bg-ink) permanen, TIDAK ikut
          toggle light/dark global, sama seperti badge rating "X pts"
          di CoffeeCard yang juga selalu gelap. Class `dark` lokal di
          wrapper ini SENGAJA ditambah supaya semua styling dark-mode
          di dalam CoffeeCard/SpotlightCard (dark:bg-white/[0.03],
          dark:text-cream/70, dst) otomatis aktif walau toggle global
          lagi di light mode -- lihat @custom-variant dark di
          globals.css: dark: aktif untuk siapa pun turunan .dark, bukan
          cuma html.dark. Tanpa ini, teks di kartu bisa gak kebaca kalau
          toggle global masih light (teks gelap di atas bg gelap). */}
      <div className="dark bg-ink text-cream">
        <section id="menu" className="mx-auto max-w-6xl px-6 py-24">
          <div className="mb-12 flex items-end justify-between">
            <div>
              <p className="font-display text-base uppercase tracking-[0.2em] text-copper">
                Single Origin
              </p>
              <h2 className="mt-2 font-display text-4xl font-bold">
                Biji Pilihan Musim Ini
              </h2>
            </div>
            <Link
              href="/catalog"
              className="hidden font-body text-sm text-copper underline-offset-4 hover:underline sm:block"
            >
              Lihat semua katalog →
            </Link>
          </div>
          <ProductGrid products={featured} />
        </section>
      </div>

      <SectionBackground>
        <WhyChooseSection />
      </SectionBackground>

      <SectionBackground>
        <StatsSection />
      </SectionBackground>

      <SectionBackground>
        <GallerySection />
      </SectionBackground>

      {/* Testimonials & Cta TIDAK dibungkus SectionBackground -- Testimonials
          udah punya bg-ink + pattern sendiri, Cta udah punya foto background
          sendiri. Bungkus di situ cuma nambah lapisan mubazir yang ketutup. */}
      <TestimonialsSection />

      <SectionBackground>
        <JournalSection />

      <MapSection />
      </SectionBackground>

      <CtaSection />
    </main>
  );
}
