# Backend (Rencana — Belum Diimplementasikan)

Folder ini sengaja masih kosong. Ditulis dulu supaya arsitektur target jelas
sebelum mulai coding, bukan supaya terlihat sudah ada progres.

## Kenapa Belum Ada Kode di Sini

Untuk kebutuhan tugas akhir sejauh ini, seluruh data produk kopi masih
di-mock langsung di `frontend/lib/data.ts`. Itu cukup untuk demo UI, tapi
tidak cukup untuk:

- Menyimpan pesanan asli dari customer
- Update stok tanpa edit kode
- Login admin yang aman
- Data yang persist antar sesi

## Rencana Arsitektur

```
backend/
├─ prisma/
│  └─ schema.prisma       # Skema relasional: products, orders, order_items, users
├─ src/
│  ├─ routes/              # atau Next.js Route Handlers jika tidak pisah server
│  ├─ services/            # Business logic (mis. validasi stok saat checkout)
│  └─ middleware/           # Auth guard untuk endpoint admin
└─ README.md               # File ini
```

**Keputusan yang belum diambil** (perlu didiskusikan sebelum mulai coding):

1. **Route Handler Next.js** (`frontend/app/api/**/route.ts`) vs **server
   terpisah** (Express/Fastify) di folder `backend/` ini. Untuk skala tugas
   akhir, Route Handler biasanya cukup dan lebih sederhana — tidak perlu
   deploy dua service terpisah. Folder `backend/` di monorepo ini baru
   relevan penuh kalau memang pilih server terpisah.
2. **ORM**: Prisma (lebih banyak dipakai, dokumentasi lengkap) atau Drizzle
   (lebih ringan, type-safe query builder).
3. **Auth**: NextAuth/Auth.js untuk admin, atau custom JWT sederhana.

## Skema Data yang Dibutuhkan (Draft)

Mengacu ke `CoffeeProduct` di `frontend/lib/types.ts`, tabel relasional
minimal yang dibutuhkan:

- `products` — id, slug, name, roast_level, process_method, price_idr, stock
- `origins` — product_id (FK), country, region, farm, altitude_m
- `tasting_notes` — product_id (FK), note
- `orders` — id, customer_name, status, created_at
- `order_items` — order_id (FK), product_id (FK), quantity, price_at_purchase
- `admin_users` — id, email, password_hash

## Status

Tidak ada kode yang bisa dijalankan di folder ini. Ini murni dokumen
perencanaan supaya saat mulai implementasi, arahnya sudah jelas dan tidak
bolak-balik ganti keputusan besar (ORM, auth strategy, dsb).
