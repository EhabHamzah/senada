import Link from "next/link";
import { Hero } from "@/components/customer/Hero";
import { ProductGrid } from "@/components/customer/ProductGrid";
import { coffeeProducts } from "@/lib/data";
import { AboutSection } from "@/components/customer/landing/AboutSection";
import { ServicesSection } from "@/components/customer/landing/ServicesSection";
import { WhyChooseSection } from "@/components/customer/landing/WhyChooseSection";
import { GallerySection } from "@/components/customer/landing/GallerySection";
import { TestimonialsSection } from "@/components/customer/landing/TestimonialsSection";
import { StatsSection } from "@/components/customer/landing/StatsSection";
import { JournalSection } from "@/components/customer/landing/JournalSection";
import { CtaSection } from "@/components/customer/landing/CtaSection";
import { StackSection } from "@/components/reactbits/StackSection";

export default function HomePage() {
  const featured = coffeeProducts.filter((p) => p.isFeatured);

  return (
    <main>
      <Hero />

      {/* Setiap section di bawah Hero dibungkus StackSection supaya
          efek overlapping-scroll konsisten -- index HARUS urut menaik
          sesuai posisi (menentukan z-index tumpukan). */}
      <StackSection index={10}>
        <div className="py-12">
          <ServicesSection />
        </div>
      </StackSection>

      <StackSection index={20}>
        <AboutSection />
      </StackSection>

      <StackSection index={30}>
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
      </StackSection>

      <StackSection index={40}>
        <WhyChooseSection />
      </StackSection>

      <StackSection index={50}>
        <StatsSection />
      </StackSection>

      <StackSection index={60}>
        <GallerySection />
      </StackSection>

      <StackSection index={70}>
        <TestimonialsSection />
      </StackSection>

      <StackSection index={80}>
        <JournalSection />
      </StackSection>

      <StackSection index={90}>
        <CtaSection />
      </StackSection>
    </main>
  );
}
