import {
  pgTable,
  serial,
  text,
  integer,
  boolean,
  real,
  jsonb,
  timestamp,
  pgEnum,
} from "drizzle-orm/pg-core";

/**
 * Skema awal: cuma tabel `products`, sengaja BELUM ada `orders` /
 * `order_items` / `admin_users` seperti draft awal di backend/README.md.
 * Alasannya: checkout sekarang jalan via WhatsApp (lib/whatsapp.ts),
 * jadi belum butuh tabel order tersendiri; admin auth juga masih
 * single-credential via env var (lib/auth/), belum butuh tabel user.
 * Kalau nanti checkout beneran (payment gateway) atau multi-admin
 * dibutuhkan, tabel itu bisa ditambah menyusul.
 *
 * Origin (country/region/farm/altitude) dan tasting notes SENGAJA
 * tidak dinormalisasi jadi tabel terpisah (beda dari draft awal) --
 * dipakai kolom native Postgres (array untuk tasting_notes, kolom
 * biasa untuk origin) supaya lebih simpel di tahap awal ini. Bisa
 * dinormalisasi ulang nanti kalau butuh query origin lintas produk
 * yang lebih kompleks (mis. "semua produk dari Aceh").
 */
export const roastLevelEnum = pgEnum("roast_level", [
  "light",
  "medium",
  "medium-dark",
  "dark",
]);

export const products = pgTable("products", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),

  originCountry: text("origin_country").notNull(),
  originRegion: text("origin_region").notNull(),
  originFarm: text("origin_farm"),
  altitudeMeters: integer("altitude_meters").notNull(),

  roastLevel: roastLevelEnum("roast_level").notNull(),
  tastingNotes: text("tasting_notes").array().notNull(),
  processMethod: text("process_method").notNull(),

  pricePerBagIdr: integer("price_per_bag_idr").notNull(),
  stock: integer("stock").notNull().default(0),
  imageUrl: text("image_url").notNull(),
  isFeatured: boolean("is_featured").notNull().default(false),

  // Field detail kandungan (opsional, sama seperti di lib/types.ts)
  netWeightGrams: integer("net_weight_grams"),
  composition: text("composition"),
  cupScore: real("cup_score"),
  grade: text("grade"),
  facts: jsonb("facts").$type<{ label: string; value: string }[]>(),

  // Rating bintang (1-5, boleh desimal mis. 4.5) + jumlah ulasan.
  // Model saat ini: admin yang input/kelola angka ini (bukan sistem
  // ulasan pelanggan yang bisa submit sendiri -- itu butuh akun
  // pelanggan yang belum ada di aplikasi ini).
  rating: real("rating"),
  reviewCount: integer("review_count"),

  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export type ProductRow = typeof products.$inferSelect;
export type NewProductRow = typeof products.$inferInsert;
