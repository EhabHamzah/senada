<p align="center">
  <img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="License">
  <img src="https://img.shields.io/badge/Next.js-16-black.svg" alt="Next.js 16">
  <img src="https://img.shields.io/badge/database-Neon%20Postgres-00E699.svg" alt="Neon Postgres">
  <img src="https://img.shields.io/badge/ORM-Drizzle-C5F74F.svg" alt="Drizzle ORM">
  <img src="https://img.shields.io/badge/deploy-Vercel-000000.svg" alt="Vercel">
</p>

<p align="center">
  <a href="https://senada-nine.vercel.app"><img src="https://img.shields.io/badge/demo-live-22c55e.svg" alt="Live Demo"></a>
  <a href="https://youtube.com/watch?v=GANTI_DENGAN_ID_VIDEO_KAMU"><img src="https://img.shields.io/badge/demo-YouTube-red.svg" alt="YouTube Demo"></a>
</p>

<h1 align="center">Senada</h1>
<p align="center">Kopi single origin Nusantara, langsung dari kebun ke cangkir kamu.</p>

---

## Tentang Senada

Senada adalah platform e-commerce kopi single origin yang menghubungkan
pelanggan langsung dengan cerita di balik tiap biji kopi — asal kebun,
ketinggian, proses sangrai, sampai rating dari pembeli lain. Dibangun sebagai
aplikasi full-stack modern: landing page interaktif, katalog dengan data
real-time dari database, sistem pemesanan lewat WhatsApp yang personal, dan
dashboard admin untuk kelola inventori.

**[Coba demo langsung →](https://senada-nine.vercel.app)**

## Fitur

- 🎨 **Landing page interaktif** — hero carousel, animasi scroll, section
  cerita brand, testimoni, dan galeri
- ☕ **Katalog produk** — 8 kopi single origin dari Aceh, Bali, Toraja,
  Papua, dan daerah lain, lengkap dengan cup score, komposisi, dan rating
  bintang
- 🛒 **Keranjang belanja** — persist di browser, hitung subtotal otomatis
- 💬 **Pemesanan via WhatsApp** — checkout generate ringkasan pesanan
  otomatis, terhubung langsung ke chat dengan admin untuk pengalaman
  pemesanan yang personal
- 🔐 **Dashboard admin** — kelola produk (tambah/edit/hapus) dengan data
  tersimpan permanen di database, dilindungi autentikasi
- 📊 **Manajemen stok** — status inventori otomatis (Aman/Menipis/Kritis/
  Habis) berbasis reorder point
- 🌗 **Dark/light mode** — tanpa flash saat load halaman

## Tech Stack

| Layer | Teknologi |
| --- | --- |
| Framework | Next.js 16 (App Router, Turbopack) |
| Bahasa | TypeScript |
| Database | Neon Postgres (serverless) |
| ORM | Drizzle ORM |
| Styling | Tailwind CSS v4 |
| Animasi | Framer Motion |
| Validasi | Zod |
| Auth | JWT (jose) + bcrypt |
| Deploy | Vercel |

## Struktur Project

```text
senada/
├─ frontend/     # Aplikasi Next.js — semua kode ada di sini
├─ docs/         # Diagram alur penggunaan & pemesanan
├─ LICENSE
└─ README.md     # File ini
```

## Mulai Cepat

```bash
cd frontend
npm install
npm run dev
```

Buka `http://localhost:3000`. Detail konfigurasi environment variable dan
setup database ada di [`frontend/README.md`](./frontend/README.md).

## Dokumentasi

- [`frontend/README.md`](./frontend/README.md) — stack detail, struktur
  folder, design system
- [`docs/alur-penggunaan.md`](./docs/alur-penggunaan.md) — alur navigasi
  pengunjung (diagram Mermaid)
- [`docs/alur-pemesanan.md`](./docs/alur-pemesanan.md) — alur checkout via
  WhatsApp (diagram Mermaid)

## Lisensi

[MIT](./LICENSE) © 2026 Muhammad Dzakwan Najmi
