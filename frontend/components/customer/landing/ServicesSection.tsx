import Image from "next/image";
import Link from "next/link";
import { services } from "@/lib/landingData";
import { FadeInWhenVisible } from "@/components/reactbits/FadeInWhenVisible";

export function ServicesSection() {
  return (
    <section className="mx-auto max-w-6xl px-6">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service, i) => (
          <FadeInWhenVisible key={service.id} delay={i * 0.1}>
            <Link
              href={service.href}
              className="group relative block aspect-[5/6] overflow-hidden rounded-2xl"
            >
              <Image
                src={service.imageUrl}
                alt={service.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <h3 className="font-display text-lg text-cream">
                  {service.title}
                </h3>
              </div>
            </Link>
          </FadeInWhenVisible>
        ))}
      </div>
    </section>
  );
}
