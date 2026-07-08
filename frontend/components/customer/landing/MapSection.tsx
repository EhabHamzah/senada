import { FadeInWhenVisible } from "@/components/reactbits/FadeInWhenVisible";

export function MapSection() {
  return (
    <section id="lokasi" className="mx-auto max-w-6xl px-6 py-16 sm:py-24">
      <div className="mb-10 text-center">
        <p className="font-display text-base uppercase tracking-[0.2em] text-copper">
          Kunjungi Kami
        </p>
        <h2 className="mt-3 font-display text-4xl font-bold">
          Lokasi Toko
        </h2>
        <p className="mt-3 font-body text-sm text-ink/60 dark:text-cream/60">
          Banjarbaru, Kalimantan Selatan
        </p>
      </div>
      <FadeInWhenVisible className="overflow-hidden rounded-2xl">
        <iframe
          title="Lokasi Senada di Banjarbaru, Kalimantan Selatan"
          src="https://www.google.com/maps?q=Banjarbaru,+Kalimantan+Selatan&output=embed"
          className="h-72 w-full border-0 sm:h-96"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </FadeInWhenVisible>
    </section>
  );
}