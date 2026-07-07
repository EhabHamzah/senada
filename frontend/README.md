# Frontend — Coffee Atelier

Next.js 16 (App Router) + Tailwind CSS v4 + komponen animasi bergaya
ReactBits. Ini adalah satu-satunya bagian project yang saat ini punya kode
yang benar-benar jalan (lihat `../backend/README.md` untuk status backend).

## Setup

```bash
npm install
npm run dev
```

Buka `http://localhost:3000`.

> **Catatan jaringan**: `next/font/google` (Fraunces, Plus Jakarta Sans, JetBrains Mono)
> butuh akses ke `fonts.googleapis.com` saat build/dev pertama kali. Ini
> normal dan akan bekerja selama komputer kamu punya akses internet standar.

## Stack

| Layer     | Teknologi                                                    |
| --------- | ------------------------------------------------------------- |
| Framework | Next.js 16 (App Router, Turbopack)                            |
| Bahasa    | TypeScript (strict mode)                                       |
| Styling   | Tailwind CSS v4 (`@theme` token di `app/globals.css`, bukan `tailwind.config.ts`) |
| Animasi   | Framer Motion (pola ala ReactBits)                              |
| Icon      | lucide-react                                                    |
| Data      | Mock relasional di `lib/data.ts` (lihat `../backend/README.md` untuk rencana penggantinya) |

## Struktur Folder

```
frontend/
├─ app/
│  ├─ layout.tsx                 # Root layout: font, ThemeProvider, no-FOUC script
│  ├─ globals.css                # Design tokens (Tailwind v4 @theme)
│  ├─ (customer)/                # Route group publik — Navbar sendiri
│  └─ (admin)/                   # Route group privat — Sidebar sendiri
├─ components/
│  ├─ reactbits/                 # Motion layer reusable
│  ├─ customer/
│  └─ admin/
├─ lib/                          # Types, mock data, utils
├─ providers/                    # ThemeProvider (dark/light mode)
└─ public/coffee/                # Placeholder image (SVG generated, bukan asli)
```

Setiap subfolder di atas punya `README.md` sendiri yang menjelaskan isi dan
alasan strukturnya — buka folder yang relevan untuk detail lebih dalam.

## Design System

- **Warna**: `ink` #0C0A08 (dark bg), `cream` #F6F1E9 (light bg), `copper`
  #C9834A (aksen utama/glow), `ember` #7A3E22 (hover/secondary), `moss`
  #4C5B44 (badge origin).
- **Tipografi**: `font-display` (Fraunces, italic untuk headline),
  `font-body` (Plus Jakarta Sans — pengganti Apercu Pro yang berlisensi),
  `font-mono` (JetBrains Mono, untuk data/label admin).
- **Dark mode**: class strategy (`dark:` variant), toggle via `ThemeProvider`,
  tanpa flash berkat inline script di `app/layout.tsx`.

## Soal ReactBits

ReactBits (reactbits.dev) bukan npm package yang di-`import` langsung —
modelnya copy-paste component (mirip shadcn/ui). Komponen di
`components/reactbits/` dibuat dari nol mengikuti pola yang sama persis
(Spotlight Card, Magnetic Button, Text Reveal) memakai Framer Motion. Kalau
nanti mau versi asli 1:1, source-nya bisa diambil dari reactbits.dev dan
ditaruh di folder yang sama — arsitekturnya sudah kompatibel.

## Bug yang Pernah Ditemukan & Diperbaiki

1. **Invalid nested interactive elements** — `Hero.tsx` awalnya membungkus
   `MagneticButton` (rendered sebagai `<button>`) di dalam `<Link>`
   (rendered sebagai `<a>`). HTML tidak mengizinkan elemen interaktif
   bersarang. Fix: `Hero` jadi client component, navigasi lewat
   `useRouter().push()`, tidak ada nesting.
2. **`setState` sinkron di dalam `useEffect`** — `ThemeProvider.tsx` awalnya
   membaca `localStorage`/`matchMedia` di `useEffect` lalu langsung
   `setState`, terdeteksi ESLint (`react-hooks/set-state-in-effect`) sebagai
   pola yang bisa memicu cascading render. Fix: pindah ke lazy initializer
   `useState(getInitialTheme)`, effect yang tersisa hanya sinkronisasi DOM.
3. **Potensi hydration mismatch di `ThemeToggle`** — kalau icon dipilih
   dengan `theme === "dark" ? <Sun/> : <Moon/>`, hasil render server
   (default "light") bisa beda strukturnya dari client (nilai asli dari
   localStorage) → React hydration error. Fix: render kedua icon selalu,
   toggle visibility murni via CSS `dark:` variant — konsisten karena class
   `dark` di `<html>` sudah diatur sebelum hydration oleh inline script.

Semua fix di atas divalidasi lewat `npx tsc --noEmit`, `npx eslint .`, dan
`npm run build`.

## Roadmap (Belum Diimplementasikan)

- [ ] State management cart (Zustand/Context) — `AddToCartButton` baru
      punya callback kosong, halaman `/cart` masih UI kosong statis.
- [ ] Form modal Create/Update di `/dashboard/menu` — baru Delete
      (client-side, belum persist).
- [ ] Koneksi ke backend asli — lihat `../backend/README.md`.
- [ ] Auth guard untuk route group `(admin)` — saat ini siapa pun yang
      tahu URL `/dashboard` bisa mengakses tanpa login. **Prioritas
      keamanan #1** sebelum di-deploy publik.
- [ ] Halaman detail produk (`/catalog/[slug]`).

## Scripts

```bash
npm run dev      # development server (Turbopack)
npm run build    # production build
npm run start    # jalankan hasil build
npm run lint     # ESLint
npx tsc --noEmit # type-check tanpa build
```
