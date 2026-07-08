/**
 * Script one-time (dijalankan via `npx tsx scripts/update-ratings.ts`)
 * untuk isi kolom rating/reviewCount ke 8 produk yang SUDAH ADA di
 * database -- beda dari scripts/seed.ts yang pakai onConflictDoNothing
 * (jadi tidak akan menyentuh row yang sudah ada). Ini UPDATE eksplisit
 * per slug, aman dijalankan berkali-kali (idempotent, karena selalu set
 * ke nilai yang sama, bukan increment).
 */
import { config } from "dotenv";
config({ path: ".env.local" });

const RATINGS: Record<string, { rating: number; reviewCount: number }> = {
  "gayo-honey": { rating: 4.7, reviewCount: 142 },
  "kintamani-natural": { rating: 4.5, reviewCount: 98 },
  "toraja-washed": { rating: 4.8, reviewCount: 210 },
  "java-preanger": { rating: 4.3, reviewCount: 56 },
  "flores-bajawa": { rating: 4.6, reviewCount: 87 },
  "mandheling-sumatra": { rating: 4.4, reviewCount: 73 },
  "wamena-papua": { rating: 4.9, reviewCount: 65 },
  "sidikalang": { rating: 4.2, reviewCount: 41 },
};

async function updateRatings() {
  const { db } = await import("@/lib/db/client");
  const { products } = await import("@/lib/db/schema");
  const { eq } = await import("drizzle-orm");

  for (const [slug, { rating, reviewCount }] of Object.entries(RATINGS)) {
    const result = await db
      .update(products)
      .set({ rating, reviewCount })
      .where(eq(products.slug, slug))
      .returning({ name: products.name });

    if (result.length === 0) {
      console.log(`  SKIP: slug "${slug}" tidak ditemukan di database`);
    } else {
      console.log(`  OK: ${result[0].name} -> ${rating} (${reviewCount} ulasan)`);
    }
  }

  console.log("\nSelesai.");
}

updateRatings()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("Update rating gagal:", error);
    process.exit(1);
  });
