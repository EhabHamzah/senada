# Alur Penggunaan — Pengunjung Website

Alur navigasi umum pengunjung di website Senada, dari landing page sampai
ke katalog dan keranjang. Untuk alur checkout/pemesanan secara detail,
lihat [`alur-pemesanan.md`](./alur-pemesanan.md).

```mermaid
flowchart TD
    A([Pengunjung buka website]) --> B[Landing Page]

    B --> C{Mau ngapain?}

    C -->|Lihat produk unggulan| D[Scroll ke section<br/>Biji Pilihan Musim Ini]
    C -->|Baca cerita brand| E[Scroll ke Tentang Kami]
    C -->|Cek kenapa pilih Senada| F[Scroll ke Kenapa Senada]
    C -->|Lihat testimoni| G[Scroll ke Testimoni]
    C -->|Langsung cari produk| H[Klik Katalog di navbar]

    D --> I[Klik salah satu produk]
    I --> J[Halaman Katalog]

    H --> J[Halaman Katalog]
    J --> K[Lihat 8 produk kopi<br/>dengan rating & harga]

    K --> L{Tertarik beli?}
    L -->|Ya| M[Klik Tambah ke Keranjang]
    L -->|Mau lihat produk lain dulu| K

    M --> N{Lanjut belanja?}
    N -->|Ya, tambah produk lain| K
    N -->|Sudah cukup| O[Buka halaman Keranjang]

    O --> P[Lanjut ke alur pemesanan]

    style A fill:#C9834A,color:#0C0A08
    style P fill:#4C5B44,color:#F6F1E9
```

## Catatan

- Landing page (`/`) dan Katalog (`/catalog`) sama-sama query data produk
  langsung dari database (Neon) — bukan lagi data statis.
- Section landing page bisa diakses langsung lewat dropdown "Lainnya" di
  navbar (anchor link ke tiap section).
- Alur setelah "Buka halaman Keranjang" dilanjutkan di
  [`alur-pemesanan.md`](./alur-pemesanan.md).
