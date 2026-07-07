# Coffee Atelier

Website e-commerce / sistem pemesanan Coffee Shop premium — tugas akhir.

Project ini disusun sebagai **monorepo sederhana**: kode UI dipisah dari kode
server/data supaya keduanya bisa berkembang sendiri-sendiri tanpa saling
tercampur, meskipun saat ini `backend/` masih berupa rencana (belum ada
implementasi jalan).

```
coffee-atelier/
├─ frontend/     # Next.js app — semua yang user lihat & pakai
├─ backend/      # Rencana API/database — lihat backend/README.md
└─ README.md     # File ini
```

## Mulai Cepat

```bash
cd frontend
npm install
npm run dev
```

Buka `http://localhost:3000`. Detail lengkap (stack, design system, roadmap,
catatan bug yang pernah ditemukan) ada di [`frontend/README.md`](./frontend/README.md).

## Kenapa Dipisah frontend/ dan backend/?

Saat ini seluruh data (`frontend/lib/data.ts`) masih mock/hardcoded di sisi
frontend. Begitu backend asli (database + API) dibuat, folder `frontend/`
tidak perlu berubah struktur — tinggal ganti sumber data dari mock ke
`fetch()`/Server Action yang manggil `backend/`. Pemisahan folder dari awal
ini investasi kecil supaya migrasi nanti tidak perlu restrukturisasi ulang.

## Status Jujur

| Bagian    | Status                                                        |
| --------- | -------------------------------------------------------------- |
| Frontend  | UI lengkap untuk landing, katalog, cart (statis), admin shell  |
| Backend   | **Belum ada kode** — baru dokumentasi rencana di `backend/README.md` |
| Auth      | Belum ada — route `(admin)` masih bisa diakses siapa saja      |
| Database  | Belum ada — semua data mock di `frontend/lib/data.ts`          |

Jangan anggap project ini "siap produksi" hanya karena UI-nya sudah bagus —
lihat roadmap di `frontend/README.md` untuk daftar lengkap yang belum selesai.
