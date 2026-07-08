import { config } from "dotenv";
import { defineConfig } from "drizzle-kit";

// dotenv defaultnya CUMA baca file bernama ".env" (bukan ".env.local")
// -- proyek ini pakai ".env.local" (konvensi Next.js), jadi path-nya
// WAJIB dikasih eksplisit. drizzle-kit CLI juga TIDAK otomatis load
// .env.local seperti Next.js (`next dev`/`next build`) -- itu perilaku
// khusus Next.js, bukan standar dotenv.
config({ path: ".env.local" });

export default defineConfig({
  schema: "./lib/db/schema.ts",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
});
