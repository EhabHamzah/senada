export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  avatarUrl: string;
}

export interface StatItem {
  id: string;
  value: number;
  suffix: string;
  label: string;
}

export interface JournalPost {
  id: string;
  title: string;
  date: string;
  commentCount: number;
  imageUrl: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  imageUrl: string;
  href: string;
}

export interface WhyChoosePoint {
  id: string;
  title: string;
  description: string;
  icon: "checkCircle" | "award";
}

export interface GalleryImage {
  id: string;
  label: string;
  imageUrl: string;
}

/**
 * Semua data di file ini konten placeholder untuk landing page Senada —
 * dibuat orisinal (bukan hasil scrape situs mana pun), siap diganti nanti
 * kalau ada testimoni/statistik asli.
 */
export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Raka Pratama",
    role: "Pelanggan Tetap",
    quote:
      "Gayo Honey dari Senada jadi rutinitas pagi saya selama setahun terakhir. Konsisten rasanya, dan cerita di balik tiap kemasan bikin ngopi terasa lebih personal.",
    avatarUrl: "/landing/testimonial-1.png",
  },
  {
    id: "2",
    name: "Dinda Amelia",
    role: "Pemilik Kedai Kopi",
    quote:
      "Saya pakai biji dari Senada untuk kedai saya sendiri. Kualitas roasting-nya stabil tiap batch, dan tim mereka selalu transparan soal asal kebun.",
    avatarUrl: "/landing/testimonial-2.png",
  },
  {
    id: "3",
    name: "Fajar Nugroho",
    role: "Barista Kompetisi",
    quote:
      "Toraja Washed mereka salah satu yang paling balanced yang pernah saya coba untuk latihan brewing. Low acidity-nya konsisten setiap saya order ulang.",
    avatarUrl: "/landing/testimonial-3.png",
  },
];

export const stats: StatItem[] = [
  { id: "1", value: 1200, suffix: "+", label: "Pelanggan Setia" },
  { id: "2", value: 18, suffix: "", label: "Kebun Mitra" },
  { id: "3", value: 6, suffix: "", label: "Tahun Beroperasi" },
];

export const journalPosts: JournalPost[] = [
  {
    id: "1",
    title: "Mengenal Proses Honey: Kenapa Gayo Honey Terasa Semanis Ini",
    date: "12 Jun 2026",
    commentCount: 4,
    imageUrl: "/landing/journal-1.png",
  },
  {
    id: "2",
    title: "Panduan Brewing V60 untuk Single Origin Light Roast",
    date: "28 Mei 2026",
    commentCount: 9,
    imageUrl: "/landing/journal-2.png",
  },
  {
    id: "3",
    title: "Cerita dari Kebun: Kunjungan ke Koperasi Ketiara, Aceh Tengah",
    date: "05 Mei 2026",
    commentCount: 12,
    imageUrl: "/landing/journal-3.png",
  },
];

export const services: ServiceItem[] = [
  {
    id: "1",
    title: "Langganan Bulanan",
    imageUrl: "/landing/service-1.png",
    href: "/catalog",
  },
  {
    id: "2",
    title: "Custom Roast Profile",
    imageUrl: "/landing/service-2.png",
    href: "/catalog",
  },
  {
    id: "3",
    title: "Grosir untuk Kedai",
    imageUrl: "/landing/service-3.png",
    href: "/catalog",
  },
];

export const whyChoosePoints: WhyChoosePoint[] = [
  {
    id: "1",
    title: "Biji Kopi Asli Nusantara",
    description:
      "Ditelusuri langsung dari kebun mitra di Aceh, Bali, dan Toraja — bukan re-packing biji impor.",
    icon: "checkCircle",
  },
  {
    id: "2",
    title: "Disangrai Mingguan, Bukan Bulanan",
    description:
      "Batch kecil tiap minggu supaya kopi sampai ke kamu dalam kondisi paling segar.",
    icon: "award",
  },
];

export const galleryImages: GalleryImage[] = [
  { id: "1", label: "Proses Sangrai", imageUrl: "/landing/gallery-1.png" },
  { id: "2", label: "Kebun Gayo", imageUrl: "/landing/gallery-2.png" },
  { id: "3", label: "Manual Brew", imageUrl: "/landing/gallery-3.png" },
  { id: "4", label: "Cupping Session", imageUrl: "/landing/gallery-4.png" },
  { id: "5", label: "Packaging", imageUrl: "/landing/gallery-5.png" },
];
