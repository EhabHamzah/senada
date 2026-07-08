import Image from "next/image";
import { AppIcon } from "@/components/ui/AppIcon";
import { ICONS } from "@/lib/icons";
import { whyChoosePoints } from "@/lib/landingData";
import { ParallaxImage } from "@/components/reactbits/ParallaxImage";
import { FadeInWhenVisible } from "@/components/reactbits/FadeInWhenVisible";

export function WhyChooseSection() {
  return (
    <section id="keunggulan" className="mx-auto max-w-6xl px-6 py-16 sm:py-24">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
        <FadeInWhenVisible className="relative aspect-[7/8] w-full overflow-hidden rounded-3xl lg:order-2">
          <ParallaxImage>
            <Image
              src="/landing/why-choose.png"
              alt="Kualitas biji kopi Senada"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </ParallaxImage>
        </FadeInWhenVisible>

        <div className="lg:order-1">
          <p className="font-display text-base uppercase tracking-[0.2em] text-copper">
            Kenapa Senada
          </p>
          <h2 className="mt-3 font-display text-4xl font-bold">
            Kualitas yang Kami Pertaruhkan
          </h2>
          <p className="mt-4 font-body text-base text-ink/60 dark:text-cream/60">
            Bukan cuma soal rasa — kami transparan soal dari mana biji kopi
            kamu berasal dan bagaimana ia sampai ke tangan kamu.
          </p>

          <div className="mt-8 space-y-6">
            {whyChoosePoints.map((point, i) => (
              <FadeInWhenVisible key={point.id} delay={i * 0.1} className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-copper/10 text-copper">
                  <AppIcon icon={ICONS[point.icon]} width={20} />
                </div>
                <div>
                  <h3 className="font-display text-lg">{point.title}</h3>
                  <p className="mt-1 font-body text-base text-ink/60 dark:text-cream/60">
                    {point.description}
                  </p>
                </div>
              </FadeInWhenVisible>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
