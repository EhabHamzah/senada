"use server";

import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { db } from "./client";
import { products } from "./schema";
import type { CoffeeProductFormOutput } from "@/lib/validation/coffeeProduct";

/**
 * Halaman yang menampilkan data produk (RSC di-cache Next.js secara
 * default) HARUS di-revalidate setelah mutasi, kalau tidak perubahan
 * baru muncul setelah cache kadaluarsa sendiri -- bukan langsung.
 */
function revalidateProductPages() {
  revalidatePath("/");
  revalidatePath("/catalog");
  revalidatePath("/dashboard");
  revalidatePath("/dashboard/menu");
}

function formOutputToDbValues(output: CoffeeProductFormOutput) {
  return {
    slug: output.slug,
    name: output.name,
    originCountry: output.originCountry,
    originRegion: output.originRegion,
    originFarm: output.originFarm || null,
    altitudeMeters: output.altitudeMeters,
    roastLevel: output.roastLevel,
    tastingNotes: output.tastingNotesRaw
      .split(",")
      .map((note) => note.trim())
      .filter((note) => note.length > 0),
    processMethod: output.processMethod,
    pricePerBagIdr: output.pricePerBagIdr,
    stock: output.stock,
    imageUrl: output.imageUrl,
    isFeatured: output.isFeatured,
    rating: output.rating ?? null,
    reviewCount: output.reviewCount ?? null,
  };
}

export async function createProductAction(
  output: CoffeeProductFormOutput
): Promise<void> {
  await db.insert(products).values(formOutputToDbValues(output));
  revalidateProductPages();
}

export async function updateProductAction(
  id: string,
  output: CoffeeProductFormOutput
): Promise<void> {
  await db
    .update(products)
    .set({ ...formOutputToDbValues(output), updatedAt: new Date() })
    .where(eq(products.id, Number(id)));
  revalidateProductPages();
}

export async function deleteProductAction(id: string): Promise<void> {
  await db.delete(products).where(eq(products.id, Number(id)));
  revalidateProductPages();
}
