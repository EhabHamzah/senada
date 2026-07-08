import { CartItem } from "@/lib/types";
import { formatIdr } from "@/lib/utils";
import { WHATSAPP_ORDER_NUMBER } from "@/lib/config";

/**
 * Ubah nomor format lokal Indonesia (mis. "0823-5782-1049") jadi format
 * internasional yang dibutuhkan wa.me (mis. "6282357821049") -- strip
 * semua karakter non-digit, lalu ganti awalan "0" jadi "62". Kalau
 * nomor sudah diawali "62" atau "+62", dibiarkan apa adanya (idempotent).
 */
export function toWhatsAppNumber(rawNumber: string): string {
  const digitsOnly = rawNumber.replace(/\D/g, "");

  if (digitsOnly.startsWith("62")) {
    return digitsOnly;
  }

  if (digitsOnly.startsWith("0")) {
    return `62${digitsOnly.slice(1)}`;
  }

  return digitsOnly;
}

/**
 * Sebelumnya function ini butuh `siteOrigin` untuk nyisipin link foto
 * produk ke pesan (karena wa.me gak bisa attach foto otomatis) -- link
 * foto SENGAJA DIHAPUS atas permintaan (pesan jadi lebih ringkas),
 * jadi parameter itu juga dihapus dari signature, bukan sekadar
 * dibiarkan nganggur.
 */
export function buildOrderWhatsAppUrl(
  items: CartItem[],
  note?: string
): string {
  const lines: string[] = ["Halo Senada! 👋 Saya mau pesan ya:", ""];

  items.forEach((item, index) => {
    const { product, quantity } = item;
    const subtotal = product.pricePerBagIdr * quantity;
    lines.push(
      `☕ ${index + 1}. ${product.name} (${product.netWeightGrams ?? 200}g) x${quantity} — ${formatIdr(subtotal)}`
    );
  });

  const grandTotal = items.reduce(
    (sum, item) => sum + item.product.pricePerBagIdr * item.quantity,
    0
  );

  lines.push("");
  lines.push(`💰 Total: ${formatIdr(grandTotal)}`);

  if (note?.trim()) {
    lines.push("");
    lines.push(`📝 Catatan: ${note.trim()}`);
  }

  lines.push("");
  lines.push("Mohon info ongkir dan cara pembayarannya ya. Terima kasih! 🙏");

  const message = lines.join("\n");
  const whatsappNumber = toWhatsAppNumber(WHATSAPP_ORDER_NUMBER);

  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}
