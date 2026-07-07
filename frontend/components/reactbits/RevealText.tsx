"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface RevealTextProps {
  text: string;
  className?: string;
  delay?: number;
  as?: "span" | "h1" | "h2" | "p";
  /**
   * "inView" (default): animate saat scroll masuk viewport (whileInView +
   * IntersectionObserver). Cocok untuk section yang di-scroll ke (About,
   * WhyChoose, dst).
   *
   * "mount": animate LANGSUNG begitu component mount, tidak menunggu
   * observer apa pun. WAJIB dipakai untuk konten yang selalu langsung
   * terlihat di first paint (mis. Hero) — `whileInView` di situ cuma
   * menambah titik gagal (timing IntersectionObserver, race condition
   * SSR/hydration) tanpa manfaat, karena elemennya memang sudah pasti
   * ada di viewport sejak awal. Bug nyata pernah terjadi: teks nyangkut
   * permanen di state `opacity: 0` karena observer tidak pernah
   * menembak event "masuk viewport" untuk elemen yang sudah di layar
   * sejak render pertama.
   */
  trigger?: "inView" | "mount";
}

/**
 * Pola ReactBits "Text Reveal": setiap kata muncul dengan stagger
 * halus, entah saat scroll masuk viewport atau langsung saat mount
 * (lihat prop `trigger`).
 *
 * Catatan a11y: teks asli tetap utuh di DOM (bukan dipecah jadi
 * huruf lepas yang merusak screen reader) — hanya dibungkus per kata.
 *
 * ⚠️ PENTING soal prop `as`: kalau parent sudah membungkus komponen ini
 * dengan elemen heading sendiri (mis. <h1>...<RevealText/>...</h1>),
 * JANGAN set `as="h1"` di sini — itu akan menghasilkan <h1> di dalam
 * <h1> (invalid nesting), yang memicu hydration mismatch karena
 * browser mem-parse-ulang HTML tidak valid secara berbeda dari server.
 * Biarkan default `as="span"` untuk kasus itu. Prop `as` hanya dipakai
 * kalau RevealText adalah SATU-SATUNYA elemen heading di section itu
 * (tidak ada <h1>/<h2> pembungkus lain di sekitarnya).
 */
export function RevealText({
  text,
  className,
  delay = 0,
  as: Component = "span",
  trigger = "inView",
}: RevealTextProps) {
  const words = text.split(" ");

  return (
    <Component className={cn("inline-block", className)}>
      {words.map((word, i) => {
        const revealAnimation = { y: "0%", opacity: 1 };
        const initialState = { y: "110%", opacity: 0 };

        return (
          <span
            key={`${word}-${i}`}
            className="inline-block overflow-hidden mr-[0.25em] align-bottom"
          >
            <motion.span
              className="inline-block"
              initial={initialState}
              {...(trigger === "mount"
                ? { animate: revealAnimation }
                : { whileInView: revealAnimation, viewport: { once: true } })}
              transition={{
                duration: 0.7,
                delay: delay + i * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {word}
            </motion.span>
          </span>
        );
      })}
    </Component>
  );
}
