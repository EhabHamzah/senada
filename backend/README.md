# Backend — Status: Digabung ke `frontend/`

Folder ini **tidak berisi kode aktif**. Ditinggalkan sebagai catatan
histori keputusan arsitektur, supaya jelas kenapa strukturnya jadi begini.

## Keputusan yang Diambil

Draft awal folder ini merencanakan server terpisah (Express/Fastify) dengan
Prisma sebagai ORM. Setelah masuk tahap implementasi, tiga keputusan besar
diambil:

1. **Tidak ada server terpisah.** Next.js Server Actions dan Server
   Component sudah cukup untuk kebutuhan CRUD skala tugas akhir ini —
   deploy satu service ke Vercel, bukan dua.
2. **ORM: Drizzle**, bukan Prisma — lebih ringan untuk serverless (tidak
   ada query engine binary terpisah yang menambah cold-start latency).
3. **Auth: JWT custom** (`jose`, edge-safe) dengan kredensial admin
   tunggal via environment variable — bukan NextAuth/Auth.js, karena cuma
   butuh satu akun admin, bukan sistem multi-user.

## Di Mana Kode "Backend"-nya Sekarang?

Semua ada di dalam `frontend/`:

| Fungsi | Lokasi |
| --- | --- |
| Skema database | `frontend/lib/db/schema.ts` |
| Koneksi database | `frontend/lib/db/client.ts` |
| Query data produk | `frontend/lib/db/queries.ts` |
| Create/Update/Delete produk | `frontend/lib/db/actions.ts` (Server Actions) |
| Auth admin (JWT + bcrypt) | `frontend/lib/auth/` |
| Guard route `/dashboard` | `frontend/proxy.ts` |
| Validasi input | `frontend/lib/validation/coffeeProduct.ts` |

## Skema yang Jadi Dipakai

Beda dari draft awal (yang merencanakan tabel `orders`/`order_items`/
`admin_users` terpisah) — skema aktual cuma satu tabel: `products`. Alasan:

- **Tidak ada tabel `orders`** — checkout jalan via WhatsApp (lihat
  `frontend/lib/whatsapp.ts`), bukan sistem pemesanan tersimpan di
  database. Lihat `docs/alur-pemesanan.md` di root untuk alurnya.
- **Tidak ada tabel `admin_users`** — auth masih single-credential via
  environment variable, bukan multi-user.
- **Origin & tasting notes tidak dinormalisasi** jadi tabel terpisah —
  dipakai kolom native Postgres (array, kolom biasa) untuk kesederhanaan
  di tahap ini.

Kalau nanti butuh checkout otomatis (payment gateway) atau multi-admin,
tabel-tabel itu bisa ditambah menyusul — bukan blocker untuk skala saat
ini.
