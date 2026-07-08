# Alur Pengumpulan — UAS Pemrograman Web 2 (Project Senada)

> Dokumen ini merangkum ketentuan tugas dari brief dosen dan memetakannya ke
> status project Senada yang sudah dikerjakan, supaya jelas apa yang masih
> perlu disiapkan sebelum submit ke Google Classroom.

## Daftar Isi

1. [Ringkasan Ketentuan Wajib](#1-ringkasan-ketentuan-wajib)
2. [PRD (Product Requirement Document)](#2-prd-product-requirement-document--wajib-belum-ada-file-terpisah)
3. [Video Presentasi (Durasi Maksimal 5 Menit)](#3-video-presentasi-durasi-maksimal-5-menit)
4. [Nilai Tambah (Bonus Points)](#4-nilai-tambah-bonus-points)
5. [Mekanisme Pengumpulan (Google Classroom)](#5-mekanisme-pengumpulan-google-classroom)
6. [Rubrik Penilaian](#6-rubrik-penilaian-untuk-prioritas-pengerjaan)
7. [Checklist Final Sebelum Submit](#7-checklist-final-sebelum-submit)
8. [(Opsional) Kalau Mau Fork Repo Sendiri](#8-opsional-kalau-mau-fork-repo-sendiri)
9. [Menerima Undangan Collaborator](#9-menerima-undangan-collaborator-untuk-temen-kamu)

## 1. Ringkasan Ketentuan Wajib

| Ketentuan | Status di Senada | Catatan |
|---|---|---|
| Autentikasi (login) | ✅ Selesai | JWT + bcryptjs, `lib/auth/actions.ts` |
| Manajemen data (CRUD) | ✅ Selesai | Admin dashboard — CRUD produk |
| Integrasi database | ✅ Selesai | Neon Postgres + Drizzle ORM |
| Boleh pakai AI (GenAI/LLM) | ✅ Dipakai | Wajib didokumentasikan di PRD & disebut di video |

Stack yang dipakai (Next.js 16, Tailwind v4, Drizzle) sudah masuk kategori
"framework web modern" yang diminta di brief — tidak perlu ganti apa pun.

## 2. PRD (Product Requirement Document) — WAJIB, belum ada file terpisah

Brief minta PRD berisi minimal:

- [ ] **Project Overview** — nama aplikasi, latar belakang masalah, target
      pengguna (contoh: pelanggan kedai kopi single-origin yang mau pesan
      online + admin yang kelola stok/pesanan)
- [ ] **User Persona & User Flow** — diagram/bagan alur pengguna (Admin vs
      Pelanggan)
- [ ] **Functional Requirements** — daftar fitur (login, katalog, cart,
      checkout WhatsApp, CRUD produk admin, dst) dalam format tabel: ID Fitur,
      Nama Fitur, Deskripsi Singkat, Prioritas Wajib/Opsional
- [ ] **Non-Functional Requirements** — performa (SSR/SSG Next.js), keamanan
      (bcrypt hash, JWT httpOnly cookie), validasi input (Zod), dst
- [ ] **Database Schema** — gambar/diagram tabel database dan relasinya
      (products, orders, users/admin, dst — dari `lib/db/schema.ts`)

**Belum ada file PRD terpisah di repo ini.** Perlu dibuat sebagai dokumen PDF
sendiri (bukan bagian dari kode), lalu diupload manual ke Google Classroom —
bukan hal yang saya bisa generate otomatis dari sini karena harus dalam
bahasa temen kamu sendiri dan sesuai gaya penulisan akademiknya. Saya bisa
bantu susun draft/outline-nya kalau diminta terpisah.

## 3. Video Presentasi (Durasi Maksimal 5 Menit)

Struktur wajib sesuai brief, dipetakan ke konten yang tinggal ditunjukkan:

1. **Opening (30 detik)** — perkenalan nama, latar belakang masalah, target
   pengguna. *(bisa baca ulang dari poin Project Overview di PRD)*
2. **Product Walkthrough** — demonstrasi alur fitur utama. Urutan yang masuk
   akal untuk Senada:
   - Landing page → scroll show responsive (mobile/tablet sudah dirapikan)
   - Klik Katalog → pilih produk → tambah ke cart
   - Checkout → WhatsApp ordering flow
   - Login admin → dashboard → CRUD produk → cek status stok
3. **AI Usage Reflection** — jelasin *bagian mana* dikerjain pakai AI
   (Claude), *bagian mana* manual. **Ini WAJIB, jangan di-skip** — brief
   eksplisit minta refleksi ini, bukan cuma "saya pakai AI" doang tapi
   spesifik bagian apa.
4. **Closing** — ringkasan singkat tantangan yang ditemui selama pengerjaan.

**Catatan penting:** karena ini project yang saya (Claude) bantu kerjain
sebagian besar, bagian "AI Usage Reflection" ini justru paling gampang diisi
jujur dan detail — lebih baik transparan soal apa yang di-generate AI vs apa
yang di-review/disesuaikan manual, daripada overclaim seolah semua manual.

## 4. Nilai Tambah (Bonus Points)

| Item Bonus | Status |
|---|---|
| Version Control (GitHub/GitLab) | ✅ Ada — `dzakwannajmi/senada` |
| Live Deployment (Vercel/Railway/Render) | ⚠️ Perlu dikonfirmasi — sertakan link domain Vercel Senada di PRD & video kalau sudah live |

## 5. Mekanisme Pengumpulan (Google Classroom)

File yang harus diupload:

- [ ] Dokumen PRD (format **.pdf**)
- [ ] Link repository (GitHub — kalau private, pastikan dosen di-invite atau
      diset public sebelum deadline)
- [ ] Video/link presentasi (YouTube unlisted atau link Drive)

## 6. Rubrik Penilaian (untuk prioritas pengerjaan)

| Kriteria Penilaian | Bobot |
|---|---|
| Kualitas PRD | 20% |
| Fungsionalitas Aplikasi | 40% |
| Teknis & Arsitektur Kode | 20% |
| Demonstrasi & Presentasi | 20% |

Fungsionalitas Aplikasi (40%, bobot terbesar) sudah paling matang di Senada.
Yang paling berisiko kena potong nilai kalau belum disiapkan: **PRD (20%)**
karena belum ada filenya sama sekali, dan **kualitas video presentasi (20%)**
karena butuh direkam & di-take terpisah, bukan otomatis dari kode.

## 7. Checklist Final Sebelum Submit

- [ ] PRD dalam PDF sudah dibuat dan mencakup 5 poin wajib di section 2
- [ ] Repo GitHub accessible oleh dosen
- [ ] Deployment live (kalau ada) dicantumkan link-nya di PRD
- [ ] Video direkam, durasi ≤ 5 menit, 4 bagian wajib semua tercakup
      (Opening, Walkthrough, AI Usage Reflection, Closing)
- [ ] Ketiga item (PRD, link repo, video) sudah diupload ke Google Classroom
      sebelum deadline

## 8. (Opsional) Kalau Mau Fork Repo Sendiri

Beda dari status collaborator (repo tetap milik `dzakwannajmi/senada`), fork
bikin salinan terpisah yang jadi milik akun sendiri — berguna kalau mau
punya riwayat commit sendiri, submit repo atas nama sendiri di Google
Classroom, atau eksperimen tanpa mempengaruhi repo asli.

### Langkah Fork (dari browser)

1. Buka halaman repo asli:
   ```
   https://github.com/dzakwannajmi/senada
   ```
2. Klik tombol **Fork** di kanan atas halaman.
3. Pilih akun tujuan (akun GitHub sendiri), biarkan nama repo default atau
   ganti sesuai keinginan.
4. Klik **Create fork**. GitHub otomatis bikin salinan penuh riwayat commit
   di `github.com/<username-sendiri>/senada`.

### Clone Hasil Fork ke Lokal

```bash
git clone https://github.com/<username-sendiri>/senada.git
cd senada
```

### Menyamakan Fork dengan Update Terbaru dari Repo Asli (Sync)

Fork **tidak otomatis update** kalau repo asli (`dzakwannajmi/senada`) ada
perubahan baru. Dua cara sync:

**Cara 1 — Lewat GitHub web (paling gampang):**
Buka halaman fork sendiri, biasanya ada tombol **Sync fork** kalau ada
commit baru dari repo asli. Klik itu, GitHub otomatis merge tanpa perlu
command line.

**Cara 2 — Lewat command line (kalau mau kontrol lebih):**

```bash
# Tambahkan repo asli sebagai remote kedua, sekali saja
git remote add upstream https://github.com/dzakwannajmi/senada.git

# Ambil perubahan terbaru dari repo asli
git fetch upstream

# Gabungkan ke branch main lokal
git checkout main
git merge upstream/main

# Push hasil sync ke fork sendiri
git push origin main
```

### Kapan Pakai Fork vs Kapan Pakai Collaborator Access

| Situasi | Rekomendasi |
|---|---|
| Ikut ngoding bareng, push langsung ke repo yang sama | Collaborator access (sudah di-setup) |
| Submit tugas atas nama sendiri di Google Classroom, butuh link repo miliknya sendiri | Fork |
| Mau eksperimen/coba-coba tanpa risiko ganggu repo utama | Fork |

**Catatan submission tugas:** karena brief UAS minta "link repository" milik
mahasiswa yang bersangkutan, fork kemungkinan besar **wajib** dipakai kalau
dosen mengecek kepemilikan repo lewat GitHub, bukan cuma status collaborator
yang bisa dianggap ambigu soal siapa "pemilik" project.

## 9. Menerima Undangan Collaborator (untuk temen kamu)

Kamu sudah di-*add* sebagai collaborator di repo `dzakwannajmi/senada`. Ini
langkah buat terima undangannya:

### Cek Undangan

Ada 2 cara:

1. **Lewat email** — cek inbox email yang terdaftar di akun GitHub kamu,
   cari email dari GitHub dengan subjek semacam "You've been invited to
   collaborate on dzakwannajmi/senada". Klik tombol **View invitation** di
   email itu.

2. **Lewat GitHub langsung** — buka:
   ```
   https://github.com/dzakwannajmi/senada/invitations
   ```
   (harus login pakai akun GitHub yang di-invite)

### Terima Undangan

Di halaman invitation, klik tombol **Accept invitation**.

### Verifikasi Sudah Berhasil

Setelah diterima, repo akan muncul di:

```
https://github.com/<username-kamu>?tab=repositories
```

Repo `senada` akan ada di daftar itu dengan label kecil bertuliskan repo
milik org/user lain (nunjukin kamu collaborator, bukan owner).

### Clone ke Lokal

```bash
git clone https://github.com/dzakwannajmi/senada.git
cd senada
```

### Cek Permission Kamu

Kalau kamu dikasih role **Write** oleh pemilik repo, kamu bisa langsung:

```bash
git add .
git commit -m "pesan commit"
git push origin main
```

Tanpa perlu fork atau bikin pull request dulu — asal pastikan kamu `git
pull origin main` dulu sebelum mulai kerja, biar nggak ada conflict sama
perubahan terbaru.

### Kalau Undangan Tidak Muncul / Expired

Undangan GitHub collaborator biasanya expired dalam 7 hari kalau tidak
direspon. Kalau linknya sudah tidak berlaku, minta pemilik repo
(dzakwannajmi) kirim ulang undangan lewat:

```
https://github.com/dzakwannajmi/senada/settings/access → Add people
```