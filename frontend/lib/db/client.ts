import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./schema";

/**
 * Pakai driver `neon-http` (bukan koneksi TCP biasa) SENGAJA -- ini
 * driver berbasis HTTP yang didesain khusus untuk lingkungan serverless
 * seperti Vercel Functions/Edge Runtime, yang tidak mendukung koneksi
 * TCP persisten. Cocok untuk query satu-kali per request (kebanyakan
 * kasus di Next.js App Router), bukan untuk transaksi panjang/kompleks.
 *
 * DATABASE_URL WAJIB ada di .env.local (lokal) dan di Environment
 * Variables Vercel (production) -- lihat frontend/.env.local.example.
 */
function getDatabaseUrl(): string {
  const url = process.env.DATABASE_URL;

  if (!url) {
    throw new Error(
      "DATABASE_URL belum di-set. Tambahkan ke .env.local (lokal) atau " +
        "Environment Variables di Vercel dashboard (production)."
    );
  }

  return url;
}

const sql = neon(getDatabaseUrl());

export const db = drizzle(sql, { schema });
