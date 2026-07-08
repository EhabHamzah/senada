/**
 * Script standalone (dijalankan via `npx tsx scripts/seed.ts`, BUKAN
 * lewat Next.js) untuk mengisi tabel `products` di Neon dengan data
 * yang sebelumnya cuma mock array di lib/data.ts.
 *
 * dotenv defaultnya CUMA baca file bernama ".env" (bukan ".env.local")
 * -- proyek ini pakai ".env.local" (konvensi Next.js), jadi path-nya
 * WAJIB dikasih eksplisit lewat `config({ path: ".env.local" })`.
 *
 * ⚠️ PENTING soal urutan: `import` statis di ES modules di-hoisting
 * (dijalankan duluan) TERLEPAS dari posisi tekstualnya di file --
 * jadi `import { db } from "@/lib/db/client"` akan tereksekusi SEBELUM
 * `config({ path: ".env.local" })` walau ditulis belakangan, bikin
 * DATABASE_URL belum ke-load saat client.ts butuh. Makanya di sini
 * dipakai `await import(...)` DINAMIS di dalam fungsi async -- itu
 * TIDAK di-hoisting, jadi urutan eksekusinya terjamin sesuai teks.
 */
import { config } from "dotenv";
config({ path: ".env.local" });

async function seed() {
  const { db } = await import("@/lib/db/client");
  const { products } = await import("@/lib/db/schema");
  const { coffeeProducts } = await import("@/lib/data");

  console.log(`Menyiapkan seed ${coffeeProducts.length} produk...`);

  for (const product of coffeeProducts) {
    await db
      .insert(products)
      .values({
        slug: product.slug,
        name: product.name,
        originCountry: product.origin.country,
        originRegion: product.origin.region,
        originFarm: product.origin.farm,
        altitudeMeters: product.origin.altitudeMeters,
        roastLevel: product.roastLevel,
        tastingNotes: product.tastingNotes,
        processMethod: product.processMethod,
        pricePerBagIdr: product.pricePerBagIdr,
        stock: product.stock,
        imageUrl: product.imageUrl,
        isFeatured: product.isFeatured,
        netWeightGrams: product.netWeightGrams,
        composition: product.composition,
        cupScore: product.cupScore,
        grade: product.grade,
        facts: product.facts,
      })
      .onConflictDoNothing({ target: products.slug });

    console.log(`  OK: ${product.name}`);
  }

  console.log("\nSelesai. Cek tabel products di Neon dashboard untuk verifikasi.");
}

seed()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("Seed gagal:", error);
    process.exit(1);
  });
