# Frontend — Senada

Next.js 16 (App Router) + Tailwind CSS v4 + Drizzle ORM (Neon Postgres).
Semua logic — UI, database, auth, checkout — ada di dalam project Next.js
ini, lewat Server Actions dan Server Component, tanpa server terpisah.

## Setup

1. Install dependency:

```bash
   npm install
```

2. Buat `.env.local` (contoh di `.env.local.example`):

```text
   ADMIN_USERNAME=admin
   ADMIN_PASSWORD_HASH=<hasil bcrypt, lihat bawah>
   SESSION_SECRET=<random 32+ karakter>
   DATABASE_URL=<connection string Neon>
```

   Generate password hash:

```bash
   node -e 'console.log(require("bcryptjs").hashSync("password-kamu", 12))'
```

   ⚠️ Kalau hash-nya mengandung `$` dan disimpan lewat Next.js env loader,
   setiap `$` **wajib** di-escape jadi `\$` (Next.js melakukan variable
   expansion pada `.env.local`, `$2b$12$...` akan salah diparse kalau
   tidak di-escape). Berlaku juga di Environment Variables Vercel.

3. Push schema database & seed data awal:

```bash
   npm run db:push
   npm run db:seed
```

4. Jalankan:

```bash
   npm run dev
```

Buka `http://localhost:3000`.

## Stack

| Layer | Teknologi |
| --- | --- |
| Framework | Next.js 16 (App Router, Turbopack) |
| Bahasa | TypeScript (strict mode) |
| Database | Neon Postgres (serverless) |
| ORM | Drizzle ORM (`drizzle-orm/neon-http`) |
| Auth | JWT custom (`jose`, edge-safe) + bcrypt |
| Validasi | Zod |
| State cart | Zustand (persist ke localStorage) |
| Styling | Tailwind CSS v4 (`@theme` di `app/globals.css`, bukan `tailwind.config.ts`) |
| Animasi | Framer Motion (pola ala ReactBits) |
| Icon | Iconify (`@iconify-icons/lucide`) |
| Font | Roboto (display/heading), Plus Jakarta Sans (body), JetBrains Mono (data/label) |

## Struktur Folder

```text
frontend/
├─ app/
│  ├─ layout.tsx                 # Root layout: font, ThemeProvider, no-FOUC script
│  ├─ globals.css                # Design tokens (Tailwind v4 @theme)
│  ├─ (customer)/                # Route publik — Navbar, landing, katalog, cart
│  └─ (admin)/                   # Route privat — dilindungi proxy.ts
├─ components/
│  ├─ reactbits/                 # Motion layer reusable (RevealText, ParallaxImage, dst)
│  ├─ customer/
│  ├─ customer/landing/          # 9 section landing page
│  ├─ admin/
│  └─ ui/                        # StarRating, AppIcon
├─ lib/
│  ├─ db/                        # schema.ts, client.ts, queries.ts, actions.ts
│  ├─ auth/                      # session.ts, actions.ts (JWT + bcrypt)
│  ├─ validation/                # Zod schema form produk
│  ├─ types.ts                   # CoffeeProduct dan tipe domain lain
│  ├─ data.ts                    # Data seed awal (dipakai scripts/seed.ts)
│  └─ whatsapp.ts                # Generator link pesan order WhatsApp
├─ scripts/
│  ├─ seed.ts                    # Isi database dari lib/data.ts (idempotent)
│  └─ update-ratings.ts          # Migrasi isi kolom rating
├─ providers/ThemeProvider.tsx   # Dark/light mode
├─ proxy.ts                      # Auth guard untuk /dashboard/**
└─ drizzle.config.ts             # Config drizzle-kit
```

## Database

Skema di `lib/db/schema.ts` — satu tabel `products`, mencakup origin,
tasting notes, roast level, harga, stok, komposisi, cup score, dan rating.

Perintah yang tersedia:

```bash
npm run db:push      # Sync schema ke Neon
npm run db:seed      # Isi produk awal (aman dijalankan ulang, skip yang sudah ada)
npm run db:studio    # Buka Drizzle Studio (GUI browse database)
npx tsx scripts/update-ratings.ts   # Migrasi isi rating produk
```

## Auth Admin

Single-credential via environment variable — JWT disimpan di cookie
httpOnly, divalidasi di `proxy.ts` untuk semua route `/dashboard/**`.
Login di `/login`.

## Pemesanan

Tombol "Pesan via WhatsApp" di `/cart` generate ringkasan pesanan
(produk, jumlah, harga, catatan) dan membuka WhatsApp dengan pesan siap
kirim ke nomor bisnis (`lib/config.ts`) — pendekatan yang menjaga
komunikasi tetap personal antara pelanggan dan admin. Detail alur:
`../docs/alur-pemesanan.md`.

## Design System

- **Warna**: `ink` #0C0A08 (dark bg), `cream` #F6F1E9 (light bg), `copper`
  #C9834A (aksen utama), `ember` #7A3E22 (warning/kritis), `moss` #4C5B44
  (badge origin/aman).
- **Tipografi**: `font-display` (Roboto bold, untuk semua heading),
  `font-body` (Plus Jakarta Sans), `font-mono` (JetBrains Mono, label/data).
- **Dark mode**: class strategy (`dark:` variant via `@custom-variant dark`
  di `globals.css`), toggle lewat `ThemeProvider`, tanpa flash berkat
  inline script anti-FOUC di `app/layout.tsx`.

## Scripts

```bash
npm run dev       # development server (Turbopack)
npm run build     # production build
npm run start     # jalankan hasil build
npm run lint      # ESLint
npx tsc --noEmit  # type-check tanpa build
```
