import { AnimatedCounter } from "@/components/reactbits/AnimatedCounter";
import { stats } from "@/lib/landingData";

export function StatsSection() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-14 sm:py-20">
      <div className="grid grid-cols-1 gap-8 rounded-3xl border border-copper/15 p-6 sm:grid-cols-3 sm:p-10">
        {stats.map((stat) => (
          <div key={stat.id} className="text-center">
            <p className="font-display text-4xl text-copper">
              <AnimatedCounter value={stat.value} suffix={stat.suffix} />
            </p>
            <p className="mt-2 font-body text-xs uppercase tracking-wider text-ink/50 dark:text-cream/50">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
