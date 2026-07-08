import { eq, desc } from "drizzle-orm";
import { db } from "./client";
import { products, type ProductRow } from "./schema";
import type { CoffeeProduct } from "@/lib/types";

/**
 * Mapper dari bentuk baris database (kolom flat: originCountry,
 * originRegion, dst) ke bentuk `CoffeeProduct` yang dipakai di seluruh
 * frontend (origin jadi object nested). Konversi id number -> string
 * SENGAJA dilakukan di sini -- DB pakai `serial` (integer auto-increment),
 * tapi seluruh komponen frontend (DataTable, CartItemRow, dst) sudah
 * dibangun mengasumsikan `id: string`. Ini satu-satunya titik konversi,
 * supaya tidak perlu ubah banyak komponen yang sudah ada.
 */
function rowToProduct(row: ProductRow): CoffeeProduct {
  return {
    id: String(row.id),
    slug: row.slug,
    name: row.name,
    origin: {
      country: row.originCountry,
      region: row.originRegion,
      farm: row.originFarm ?? undefined,
      altitudeMeters: row.altitudeMeters,
    },
    roastLevel: row.roastLevel,
    tastingNotes: row.tastingNotes,
    processMethod: row.processMethod,
    pricePerBagIdr: row.pricePerBagIdr,
    stock: row.stock,
    imageUrl: row.imageUrl,
    isFeatured: row.isFeatured,
    netWeightGrams: row.netWeightGrams ?? undefined,
    composition: row.composition ?? undefined,
    cupScore: row.cupScore ?? undefined,
    grade: row.grade ?? undefined,
    facts: row.facts ?? undefined,
    rating: row.rating ?? undefined,
    reviewCount: row.reviewCount ?? undefined,
  };
}

export async function getAllProducts(): Promise<CoffeeProduct[]> {
  const rows = await db
    .select()
    .from(products)
    .orderBy(desc(products.createdAt));
  return rows.map(rowToProduct);
}

export async function getFeaturedProducts(): Promise<CoffeeProduct[]> {
  const rows = await db
    .select()
    .from(products)
    .where(eq(products.isFeatured, true))
    .orderBy(desc(products.createdAt));
  return rows.map(rowToProduct);
}

export async function getProductBySlug(
  slug: string
): Promise<CoffeeProduct | undefined> {
  const rows = await db
    .select()
    .from(products)
    .where(eq(products.slug, slug))
    .limit(1);
  return rows[0] ? rowToProduct(rows[0]) : undefined;
}
