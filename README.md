# Senada

Website e-commerce kopi single origin Nusantara — tugas akhir.

```text
coffee-atelier/
├─ frontend/     # Next.js app — UI + database + auth + semua logic
├─ backend/      # Dokumentasi historis (lihat backend/README.md)
└─ README.md     # File ini
```

## Mulai Cepat

```bash
cd frontend
npm install
npm run dev
```

Buka `http://localhost:3000`. Butuh `.env.local` berisi `DATABASE_URL`,
`ADMIN_USERNAME`, `ADMIN_PASSWORD_HASH`, `SESSION_SECRET` — lihat
`frontend/.env.local.example`.

## Status Saat Ini

| Bagian | Status |
| --- | --- |
| Landing page | Selesai — hero carousel, 9 section, animasi scroll |
| Katalog & keranjang | Selesai — data dari database asli (Neon) |
| Pemesanan | Selesai — checkout via WhatsApp (bukan payment gateway) |
| Admin dashboard | Selesai — CRUD produk persist ke database, auth guard aktif |
| Database | Neon Postgres + Drizzle ORM, tabel `products` |
| Deploy | Belum — masih jalan lokal |

## Kenapa Cuma Ada `frontend/`?

Awalnya folder `backend/` disiapkan untuk server terpisah (Express/Fastify).
Setelah masuk tahap implementasi, keputusannya berubah: database (Drizzle +
Neon) dan logic server (Server Actions Next.js) ternyata lebih simpel
ditaruh **langsung di dalam** `frontend/` — tidak perlu deploy dua service
terpisah untuk skala tugas akhir ini. Folder `backend/` dipertahankan
sebagai catatan histori keputusan, bukan kode aktif. Detail lengkap di
[`backend/README.md`](./backend/README.md).

## Dokumentasi Lain

- [`frontend/README.md`](./frontend/README.md) — stack, struktur folder,
  design system, cara jalankan migrasi database
- [`docs/alur-penggunaan.md`](./docs/alur-penggunaan.md) — alur navigasi
  pengunjung (diagram Mermaid)
- [`docs/alur-pemesanan.md`](./docs/alur-pemesanan.md) — alur checkout via
  WhatsApp (diagram Mermaid)
