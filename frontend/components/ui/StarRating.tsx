import { AppIcon } from "@/components/ui/AppIcon";
import { ICONS } from "@/lib/icons";

interface StarRatingProps {
  /** 0-5, boleh desimal (mis. 4.5) */
  rating: number;
  reviewCount?: number;
  size?: number;
  className?: string;
}

/**
 * Render 5 bintang dengan dukungan fill desimal (mis. rating 4.3 ->
 * bintang ke-5 terisi 30%) -- teknik overlay: bintang abu-abu (kosong)
 * di belakang, bintang copper (terisi) di depan dengan lebar di-clip
 * sesuai persentase. Icon Lucide `star` cuma py outline/stroke (tidak
 * ada varian solid terpisah di set ini), tapi teknik overlay warna ini
 * tetap kebaca jelas sebagai "terisi vs kosong" tanpa perlu varian
 * solid khusus.
 */
export function StarRating({
  rating,
  reviewCount,
  size = 14,
  className = "",
}: StarRatingProps) {
  const clampedRating = Math.max(0, Math.min(5, rating));

  return (
    <div className={`flex items-center gap-1.5 ${className}`}>
      <div className="flex" aria-hidden>
        {[0, 1, 2, 3, 4].map((i) => {
          const fillPercent = Math.max(
            0,
            Math.min(100, (clampedRating - i) * 100)
          );
          return (
            <div
              key={i}
              className="relative"
              style={{ width: size, height: size }}
            >
              <AppIcon
                icon={ICONS.star}
                width={size}
                className="absolute inset-0 text-ink/20 dark:text-cream/20"
              />
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ width: `${fillPercent}%` }}
              >
                <AppIcon
                  icon={ICONS.star}
                  width={size}
                  className="text-copper"
                />
              </div>
            </div>
          );
        })}
      </div>
      <span
        className="font-mono text-xs text-ink/60 dark:text-cream/60"
        aria-label={`Rating ${clampedRating.toFixed(1)} dari 5${
          reviewCount !== undefined ? `, ${reviewCount} ulasan` : ""
        }`}
      >
        {clampedRating.toFixed(1)}
        {reviewCount !== undefined && (
          <span className="text-ink/40 dark:text-cream/40">
            {" "}
            ({reviewCount})
          </span>
        )}
      </span>
    </div>
  );
}
