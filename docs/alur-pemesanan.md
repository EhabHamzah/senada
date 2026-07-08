# Alur Pemesanan — Checkout via WhatsApp

⚠️ **Penting**: ini **bukan** sistem checkout/payment gateway otomatis.
Pembayaran dan konfirmasi pesanan tetap manual lewat percakapan WhatsApp
antara pelanggan dan admin. Diagram di bawah menjelaskan alur teknis +
manual yang sesungguhnya terjadi, bukan proses yang sepenuhnya otomatis.

```mermaid
flowchart TD
    A([Pelanggan buka halaman Keranjang]) --> B{Keranjang kosong?}

    B -->|Ya| C[Tampil pesan kosong<br/>+ tombol ke Katalog]
    C --> Z([Selesai — belum ada pesanan])

    B -->|Tidak| D[Tampil daftar item<br/>+ subtotal per produk]

    D --> E[Isi catatan opsional<br/>alamat, waktu kirim, dll]
    E --> F[Klik tombol<br/>'Pesan via WhatsApp']

    F --> G[Sistem generate teks pesan<br/>otomatis: daftar produk,<br/>jumlah, harga, total, catatan]
    G --> H[Browser buka wa.me<br/>dengan pesan sudah terisi]

    H --> I[Pelanggan review pesan<br/>di aplikasi WhatsApp]
    I --> J{Pelanggan kirim?}
    J -->|Batal| Z2([Pesanan tidak terkirim])
    J -->|Ya, kirim| K[Pesan masuk ke<br/>WhatsApp admin]

    K --> L[Admin baca pesanan]
    L --> M[Admin balas:<br/>info ongkir + cara bayar]
    M --> N[Pelanggan transfer/bayar<br/>secara manual]
    N --> O[Pelanggan kirim bukti bayar<br/>via chat]
    O --> P[Admin konfirmasi<br/>+ proses pesanan]
    P --> Q[Admin update stok produk<br/>lewat dashboard admin]
    Q --> R([Pesanan dikirim ke pelanggan])

    style A fill:#C9834A,color:#0C0A08
    style R fill:#4C5B44,color:#F6F1E9
    style Z fill:#7A3E22,color:#F6F1E9
    style Z2 fill:#7A3E22,color:#F6F1E9
```

## Batasan Teknis yang Perlu Diketahui

1. **Tidak ada tabel `orders` di database.** Pesanan tidak tersimpan/
   tercatat otomatis di sistem — satu-satunya "catatan" pesanan ada di
   riwayat chat WhatsApp. Halaman `/dashboard/orders` di admin sengaja
   tidak berpura-pura menampilkan daftar pesanan yang sebenarnya tidak
   ada.
2. **Link `wa.me` cuma bisa pre-fill teks**, tidak bisa melampirkan foto
   produk secara otomatis — keterbatasan dari WhatsApp sendiri, bukan
   bug aplikasi.
3. **Update stok manual.** Setelah pesanan diproses, admin harus update
   angka stok produk sendiri lewat `/dashboard/menu` — tidak otomatis
   berkurang saat ada pesanan (karena pesanan tidak tercatat di
   database).

## Kode Terkait

- `frontend/lib/whatsapp.ts` — generator teks pesan & link `wa.me`
- `frontend/components/customer/CartView.tsx` — UI keranjang + tombol pesan
- `frontend/lib/config.ts` — nomor WhatsApp tujuan
