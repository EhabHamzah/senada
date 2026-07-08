import Image from "next/image";
import { journalPosts } from "@/lib/landingData";
import { FadeInWhenVisible } from "@/components/reactbits/FadeInWhenVisible";

export function JournalSection() {
  return (
    <section id="jurnal" className="mx-auto max-w-6xl px-6 py-16 sm:py-24">
      <div className="mb-12 flex items-end justify-between">
        <div>
          <p className="font-display text-base uppercase tracking-[0.2em] text-copper">
            Cerita &amp; Wawasan
          </p>
          <h2 className="mt-3 font-display text-4xl font-bold">
            Jurnal Senada
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {journalPosts.map((post, i) => (
          <FadeInWhenVisible key={post.id} delay={i * 0.1}>
            <article className="group">
              <div className="relative aspect-[3/2] overflow-hidden rounded-2xl">
                <Image
                  src={post.imageUrl}
                  alt={post.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>
              <p className="mt-4 font-mono text-xs text-ink/40 dark:text-cream/40">
                {post.date} · {post.commentCount} komentar
              </p>
              <h3 className="mt-2 font-display text-lg leading-snug">
                {post.title}
              </h3>
            </article>
          </FadeInWhenVisible>
        ))}
      </div>
    </section>
  );
}
