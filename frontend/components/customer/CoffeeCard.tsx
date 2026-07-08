import Image from "next/image";
import { CoffeeProduct, ROAST_LABEL } from "@/lib/types";
import { formatIdr } from "@/lib/utils";
import { SpotlightCard } from "@/components/reactbits/SpotlightCard";
import { StarRating } from "@/components/ui/StarRating";
import { AddToCartButton } from "./AddToCartButton";

export function CoffeeCard({ product }: { product: CoffeeProduct }) {
  return (
    <SpotlightCard className="flex flex-col">
      <div className="relative aspect-[4/5] w-full">
        <Image
          src={product.imageUrl}
          alt={`Kemasan kopi ${product.name}`}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        <span className="absolute left-3 top-3 rounded-full bg-moss/90 px-3 py-1 font-body text-[10px] font-semibold uppercase tracking-wider text-cream">
          {product.origin.region}
        </span>
        {product.cupScore && (
          <span className="absolute right-3 top-3 rounded-full bg-ink/80 px-3 py-1 font-mono text-[10px] font-medium text-copper backdrop-blur-sm">
            {product.cupScore.toFixed(1)} pts
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-xl">{product.name}</h3>
        <p className="mt-1 font-body text-xs text-copper">
          {ROAST_LABEL[product.roastLevel]} · {product.processMethod}
        </p>

        {product.rating !== undefined && (
          <StarRating
            rating={product.rating}
            reviewCount={product.reviewCount}
            className="mt-2"
          />
        )}

        <ul className="mt-3 flex flex-wrap gap-1.5">
          {product.tastingNotes.map((note) => (
            <li
              key={note}
              className="rounded-full border border-copper/30 px-2.5 py-0.5 font-body text-xs text-ink/70 dark:text-cream/70"
            >
              {note}
            </li>
          ))}
        </ul>

        <div className="mt-3 font-body text-xs text-ink/50 dark:text-cream/50">
          {product.origin.altitudeMeters.toLocaleString("id-ID")} mdpl
          {product.origin.farm ? ` · ${product.origin.farm}` : ""}
        </div>

        {(product.composition || product.netWeightGrams) && (
          <div className="mt-2 flex items-center gap-2 border-t border-copper/10 pt-2 font-body text-xs text-ink/60 dark:text-cream/60">
            {product.composition && <span>{product.composition}</span>}
            {product.composition && product.netWeightGrams && (
              <span aria-hidden>·</span>
            )}
            {product.netWeightGrams && (
              <span className="font-mono">{product.netWeightGrams} g</span>
            )}
          </div>
        )}

        <div className="mt-auto flex items-center justify-between pt-5">
          <span className="font-display text-lg">
            {formatIdr(product.pricePerBagIdr)}
          </span>
          <AddToCartButton product={product} />
        </div>
      </div>
    </SpotlightCard>
  );
}
