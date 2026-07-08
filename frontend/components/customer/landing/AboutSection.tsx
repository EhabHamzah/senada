import Image from "next/image";
import { AppIcon } from "@/components/ui/AppIcon";
import { ICONS } from "@/lib/icons";
import { RevealText } from "@/components/reactbits/RevealText";
import { ParallaxImage } from "@/components/reactbits/ParallaxImage";
import { FadeInWhenVisible } from "@/components/reactbits/FadeInWhenVisible";

export function AboutSection() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-16 sm:py-24">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
        <FadeInWhenVisible className="relative aspect-[7/8] w-full overflow-hidden rounded-3xl">
          <ParallaxImage>
            <Image
              src="/landing/about.png"
              alt="Proses penyangraian kopi Senada"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </ParallaxImage>
        </FadeInWhenVisible>

        <FadeInWhenVisible delay={0.15}>
          <p className="font-display text-base uppercase tracking-[0.2em] text-copper">
            Tentang Kami
          </p>
          <h2 className="mt-3 font-display text-4xl font-bold">
            <RevealText text="Pusat Kopi Organik" trigger="mount" />
            <br />
            <RevealText text="dari Kebun Nusantara" delay={0.2} trigger="mount" />
          </h2>
          <p className="mt-5 font-body text-base leading-relaxed text-ink/70 dark:text-cream/70">
            Senada lahir dari keinginan sederhana: menghubungkan petani kopi
            Nusantara langsung ke meja kamu, tanpa rantai distribusi yang
            memotong cerita di baliknya. Setiap biji ditelusuri sampai ke
            kebun asalnya, disangrai dalam batch kecil supaya rasa aslinya
            tetap terjaga.
          </p>

          <div className="mt-6 flex items-start gap-4 rounded-2xl border border-copper/15 p-5">
            <AppIcon
              icon={ICONS.quote}
              width={28}
              className="shrink-0 text-copper/40"
            />
            <div className="flex items-center gap-3">
              <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full">
                <Image
                  src="/landing/quote-portrait.png"
                  alt="Founder Senada"
                  fill
                  className="object-cover"
                  sizes="48px"
                />
              </div>
              <p className="font-body text-sm italic text-ink/70 dark:text-cream/70">
                &ldquo;Kami percaya kopi terbaik lahir dari kejujuran ke
                petaninya.&rdquo;
              </p>
            </div>
          </div>
        </FadeInWhenVisible>
      </div>
    </section>
  );
}
