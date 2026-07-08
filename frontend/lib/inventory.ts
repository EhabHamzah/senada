export interface StockStatus {
  label: string;
  badgeClass: string;
  barClass: string;
  description: string;
}

/**
 * Ambang batas (threshold) status stok — pola "reorder point" standar
 * yang dipakai retail/F&B skala kecil. Angka ini KEPUTUSAN BISNIS, bukan
 * rumus matematis baku -- masuk akal buat produk yang biasanya di-restock
 * per 20-30 bag sekali order ke kebun mitra. Kalau volume order/gudang
 * kamu beda jauh dari itu, angka ini perlu disesuaikan (bisa dijadikan
 * konfigurasi per produk nanti, bukan konstanta global seperti sekarang).
 */
const CRITICAL_THRESHOLD = 5; // di bawah ini: segera restock
const LOW_THRESHOLD = 15; // di bawah ini: mulai rencanakan restock

/**
 * Kenapa status bertingkat (bukan cuma persentase kayak sebelumnya)?
 * Pemilik UMKM mikirnya "tinggal berapa bag" dan "perlu order sekarang
 * atau belum", bukan "68% dari kapasitas". Persentase abstrak (mis.
 * stock/30*100) gak actionable -- gak ngasih tau kapan harus bertindak.
 * Status berjenjang ini langsung jawab "apa yang perlu saya lakukan".
 */
export function getStockStatus(stock: number): StockStatus {
  if (stock === 0) {
    return {
      label: "Habis",
      badgeClass: "bg-red-950/40 text-red-400 dark:bg-red-500/15",
      barClass: "bg-red-500",
      description: "Restock urgent -- produk tidak bisa dijual",
    };
  }

  if (stock < CRITICAL_THRESHOLD) {
    return {
      label: "Kritis",
      badgeClass: "bg-ember/15 text-ember",
      barClass: "bg-ember",
      description: `Sisa ${stock} bag -- segera restock`,
    };
  }

  if (stock < LOW_THRESHOLD) {
    return {
      label: "Menipis",
      badgeClass: "bg-copper/15 text-copper",
      barClass: "bg-copper",
      description: "Mulai rencanakan restock",
    };
  }

  return {
    label: "Aman",
    badgeClass: "bg-moss/15 text-moss",
    barClass: "bg-moss",
    description: "Stok mencukupi",
  };
}

/**
 * Persentase bar visual -- dihitung relatif terhadap LOW_THRESHOLD*2
 * (30 bag) sebagai "target stok penuh" asumsi. Beda dari sebelumnya:
 * sekarang murni buat elemen visual pendukung, BUKAN sumber informasi
 * utama (itu peran badge status + angka literal di sebelahnya).
 */
export function getStockPercentage(stock: number): number {
  const assumedFullStock = LOW_THRESHOLD * 2;
  return Math.min(100, (stock / assumedFullStock) * 100);
}
