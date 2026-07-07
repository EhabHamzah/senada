export interface HeroSlide {
  id: string;
  imageUrl: string;
  eyebrow: string;
  headingLines: [string, string];
  subtext: string;
}

/**
 * Konten tiap slide hero — SENGAJA cuma background, eyebrow, heading,
 * dan subtext yang berubah per slide (sesuai request). Tombol CTA
 * (Jelajahi Katalog / Cerita Kami) TIDAK ikut berubah antar slide,
 * biar konsisten sebagai satu-satunya jalur aksi utama.
 */
export const heroSlides: HeroSlide[] = [
  {
    id: "1",
    imageUrl: "/landing/hero-bg.png",
    eyebrow: "Disangrai dalam Batch Kecil",
    headingLines: ["Setiap cangkir punya", "asal-usul sendiri."],
    subtext:
      "Kami menelusuri kebun kopi terbaik Nusantara dan menyangrainya seminggu sekali — bukan sebulan sekali.",
  },
  {
    id: "2",
    imageUrl: "/landing/hero-bg-2.png",
    eyebrow: "Dari Kebun ke Cangkir",
    headingLines: ["Kopi Nusantara,", "cerita sesungguhnya."],
    subtext:
      "Kami bekerja langsung dengan petani mitra di Aceh, Bali, dan Toraja — tanpa rantai distribusi yang memotong cerita di baliknya.",
  },
  {
    id: "3",
    imageUrl: "/landing/hero-bg-3.png",
    eyebrow: "Racikan Konsisten Tiap Batch",
    headingLines: ["Rasa yang sama,", "batch demi batch."],
    subtext:
      "Setiap biji melalui cupping ketat sebelum sampai ke kamu — kualitas yang bisa kamu andalkan tiap kali order.",
  },
];
