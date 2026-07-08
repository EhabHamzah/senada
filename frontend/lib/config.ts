/**
 * Konfigurasi bisnis yang sifatnya PUBLIK (bukan secret) — aman ditaruh
 * langsung di kode, beda dari .env.local yang isinya kredensial rahasia.
 *
 * Cara ganti nomor WhatsApp: edit WHATSAPP_ORDER_NUMBER di bawah, format
 * bebas (boleh pakai strip/spasi) -- fungsi di lib/whatsapp.ts yang
 * urus normalisasi ke format internasional.
 */
export const WHATSAPP_ORDER_NUMBER = "0823-5782-1049";
