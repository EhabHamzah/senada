import { AppIcon } from "@/components/ui/AppIcon";
import { ICONS } from "@/lib/icons";
import { WHATSAPP_ORDER_NUMBER } from "@/lib/config";

export const metadata = {
  title: "Pesanan — Senada Admin",
};

/**
 * Belum ada tabel `orders` di database (checkout sekarang jalan via
 * WhatsApp, lihat lib/whatsapp.ts) -- jadi halaman ini SENGAJA tidak
 * berpura-pura menampilkan daftar pesanan yang tidak beneran ada.
 * Isinya informasi jujur: ke mana pesanan masuk sekarang, dan status
 * roadmap kalau nanti mau dibangun sistem tracking pesanan sungguhan.
 */
export default function OrdersPage() {
  return (
    <div>
      <h1 className="font-display text-3xl">Pesanan</h1>
      <p className="mt-1 font-body text-sm text-ink/60 dark:text-cream/60">
        Status sistem pemesanan saat ini.
      </p>

      <div className="mt-8 rounded-2xl border border-copper/15 p-8 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366]/10 text-[#25D366]">
          <AppIcon icon={ICONS.messageCircle} width={28} />
        </div>
        <h2 className="mt-4 font-display text-xl">
          Pesanan Masuk Lewat WhatsApp
        </h2>
        <p className="mx-auto mt-2 max-w-md font-body text-sm text-ink/60 dark:text-cream/60">
          Belum ada sistem tracking pesanan terintegrasi di dashboard ini.
          Saat pelanggan checkout, mereka diarahkan ke chat WhatsApp berisi
          ringkasan pesanan (produk, jumlah, harga, link foto, dan
          catatan) ke nomor bisnis kamu.
        </p>
        <p className="mt-4 font-mono text-sm text-copper">
          {WHATSAPP_ORDER_NUMBER}
        </p>

        <div className="mx-auto mt-6 max-w-md rounded-xl border border-copper/10 bg-copper/5 p-4 text-left">
          <p className="font-mono text-xs uppercase tracking-wider text-copper">
            Roadmap
          </p>
          <p className="mt-2 font-body text-xs text-ink/60 dark:text-cream/60">
            Kalau nanti mau ada tabel `orders` sungguhan (status pesanan,
            riwayat, tracking) -- itu butuh desain skema database baru
            dan alur checkout yang beda dari sekarang. Belum dikerjakan.
          </p>
        </div>
      </div>
    </div>
  );
}
