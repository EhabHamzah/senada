import { z } from "zod";
import { CoffeeProduct } from "@/lib/types";

export const ROAST_LEVELS = ["light", "medium", "medium-dark", "dark"] as const;

/**
 * Schema ini validasi INPUT MENTAH dari form (semua field text/number di
 * <input> selalu berupa string, checkbox selalu boolean di state React).
 * `z.coerce.number()` mengubah string jadi number dulu sebelum divalidasi,
 * jadi urutannya: coerce -> validate, bukan validate string lalu convert
 * manual — menghindari kelas bug "lupa convert" atau convert dua kali.
 */
export const coffeeProductFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Nama wajib diisi")
    .max(80, "Maksimal 80 karakter"),
  slug: z
    .string()
    .trim()
    .min(1, "Slug wajib diisi")
    .regex(
      /^[a-z0-9]+(-[a-z0-9]+)*$/,
      "Slug cuma boleh huruf kecil, angka, dan tanda hubung (mis. gayo-honey)"
    ),
  originCountry: z.string().trim().min(1, "Negara wajib diisi"),
  originRegion: z.string().trim().min(1, "Daerah/region wajib diisi"),
  originFarm: z.string().trim(),
  altitudeMeters: z.coerce
    .number({ error: "Ketinggian harus berupa angka" })
    .int("Ketinggian harus bilangan bulat")
    .min(0, "Ketinggian tidak boleh negatif"),
  roastLevel: z.enum(ROAST_LEVELS, {
    error: "Roast level wajib dipilih",
  }),
  processMethod: z.string().trim().min(1, "Proses wajib diisi"),
  tastingNotesRaw: z
    .string()
    .trim()
    .min(1, "Minimal 1 tasting note (pisahkan dengan koma)"),
  pricePerBagIdr: z.coerce
    .number({ error: "Harga harus berupa angka" })
    .int("Harga harus bilangan bulat")
    .positive("Harga harus lebih dari 0"),
  stock: z.coerce
    .number({ error: "Stok harus berupa angka" })
    .int("Stok harus bilangan bulat")
    .min(0, "Stok tidak boleh negatif"),
  imageUrl: z.string().trim().min(1, "URL gambar wajib diisi"),
  isFeatured: z.boolean(),
  // preprocess dulu: string kosong -> undefined SEBELUM masuk coerce.number(),
  // supaya field kosong beneran keanggep "belum diisi" (undefined), bukan
  // ke-coerce jadi 0 (Number("") === 0 di JS, itu jebakan kalau tidak
  // di-preprocess seperti ini).
  rating: z.preprocess(
    (val) => (val === "" ? undefined : val),
    z.coerce
      .number({ error: "Rating harus berupa angka" })
      .min(0, "Rating minimal 0")
      .max(5, "Rating maksimal 5")
      .optional()
  ),
  reviewCount: z.preprocess(
    (val) => (val === "" ? undefined : val),
    z.coerce
      .number({ error: "Jumlah ulasan harus berupa angka" })
      .int("Jumlah ulasan harus bilangan bulat")
      .min(0, "Jumlah ulasan tidak boleh negatif")
      .optional()
  ),
});

export type CoffeeProductFormOutput = z.output<typeof coffeeProductFormSchema>;

/**
 * Tipe form state terpisah dari `z.input<typeof schema>` dengan sengaja.
 * Semua field numerik di sini tetap `string` (apa adanya dari
 * `<input>`), supaya komponen form tidak perlu tahu detail internal
 * `z.coerce` dan tidak butuh type-cast yang tidak jujur (mis.
 * `"" as unknown as number`). Konversi ke number/array cuma terjadi
 * sekali, di titik validasi (`coffeeProductFormSchema.safeParse`).
 */
export interface CoffeeProductFormFields {
  name: string;
  slug: string;
  originCountry: string;
  originRegion: string;
  originFarm: string;
  altitudeMeters: string;
  roastLevel: (typeof ROAST_LEVELS)[number];
  processMethod: string;
  tastingNotesRaw: string;
  pricePerBagIdr: string;
  stock: string;
  imageUrl: string;
  isFeatured: boolean;
  rating: string;
  reviewCount: string;
}

export const emptyProductFormFields: CoffeeProductFormFields = {
  name: "",
  slug: "",
  originCountry: "Indonesia",
  originRegion: "",
  originFarm: "",
  altitudeMeters: "",
  roastLevel: "medium",
  processMethod: "",
  tastingNotesRaw: "",
  pricePerBagIdr: "",
  stock: "",
  imageUrl: "",
  isFeatured: false,
  rating: "",
  reviewCount: "",
};

/** Untuk pre-fill form saat mode edit (product asli -> string form fields). */
export function coffeeProductToFormFields(
  product: CoffeeProduct
): CoffeeProductFormFields {
  return {
    name: product.name,
    slug: product.slug,
    originCountry: product.origin.country,
    originRegion: product.origin.region,
    originFarm: product.origin.farm ?? "",
    altitudeMeters: String(product.origin.altitudeMeters),
    roastLevel: product.roastLevel,
    processMethod: product.processMethod,
    tastingNotesRaw: product.tastingNotes.join(", "),
    pricePerBagIdr: String(product.pricePerBagIdr),
    stock: String(product.stock),
    imageUrl: product.imageUrl,
    isFeatured: product.isFeatured,
    rating: product.rating !== undefined ? String(product.rating) : "",
    reviewCount:
      product.reviewCount !== undefined ? String(product.reviewCount) : "",
  };
}
