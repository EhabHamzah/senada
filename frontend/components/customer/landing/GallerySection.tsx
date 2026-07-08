import Image from "next/image";
import { galleryImages } from "@/lib/landingData";
import { FadeInWhenVisible } from "@/components/reactbits/FadeInWhenVisible";

export function GallerySection() {
  return (
    <section id="galeri" className="mx-auto max-w-6xl px-6 py-16 sm:py-24">
      <div className="mb-12 text-center">
        <p className="font-display text-base uppercase tracking-[0.2em] text-copper">
          Di Balik Layar
        </p>
        <h2 className="mt-3 font-display text-4xl font-bold">Galeri Senada</h2>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
        {galleryImages.map((image, i) => (
          <FadeInWhenVisible
            key={image.id}
            delay={(i % 5) * 0.08}
            className={`group relative overflow-hidden rounded-xl ${
              i === 0 ? "col-span-2 row-span-2 aspect-square sm:aspect-auto" : "aspect-square"
            }`}
          >
            <Image
              src={image.imageUrl}
              alt={image.label}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, 20vw"
            />
            <div className="absolute inset-0 flex items-end bg-ink/0 p-3 opacity-0 transition-opacity group-hover:bg-ink/40 group-hover:opacity-100">
              <span className="font-body text-xs text-cream">
                {image.label}
              </span>
            </div>
          </FadeInWhenVisible>
        ))}
      </div>
    </section>
  );
}
