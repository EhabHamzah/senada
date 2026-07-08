import { AppIcon } from "@/components/ui/AppIcon";
import { ICONS } from "@/lib/icons";
import { WHATSAPP_ORDER_NUMBER } from "@/lib/config";

export const metadata = {
  title: "Pengaturan — Senada Admin",
};

/**
 * Auth admin masih single-credential via environment variable (lihat
 * lib/auth/), BUKAN tabel user di database -- jadi halaman ini tidak
 * punya form "ganti password" interaktif (itu butuh nulis ke .env.local
 * server, bukan sesuatu yang aman dilakukan lewat form web biasa).
 * Instruksinya ditampilkan sebagai panduan manual saja.
 */
export default function SettingsPage() {
  return (
    <div>
      <h1 className="font-display text-3xl">Pengaturan</h1>
      <p className="mt-1 font-body text-sm text-ink/60 dark:text-cream/60">
        Konfigurasi bisnis dan akun admin.
      </p>

      <div className="mt-8 space-y-6">
        <section className="rounded-2xl border border-copper/15 p-6">
          <div className="flex items-center gap-3">
            <AppIcon icon={ICONS.messageCircle} width={18} className="text-copper" />
            <h2 className="font-display text-lg">Nomor WhatsApp Pesanan</h2>
          </div>
          <p className="mt-2 font-body text-sm text-ink/60 dark:text-cream/60">
            Nomor yang menerima pesan pesanan dari pelanggan.
          </p>
          <p className="mt-3 font-mono text-sm text-copper">
            {WHATSAPP_ORDER_NUMBER}
          </p>
          <p className="mt-3 font-body text-xs text-ink/40 dark:text-cream/40">
            Untuk ganti nomor ini, edit{" "}
            <code className="rounded bg-copper/10 px-1.5 py-0.5">
              lib/config.ts
            </code>{" "}
            di kode sumber (belum ada form ganti dari dashboard).
          </p>
        </section>

        <section className="rounded-2xl border border-copper/15 p-6">
          <div className="flex items-center gap-3">
            <AppIcon icon={ICONS.settings} width={18} className="text-copper" />
            <h2 className="font-display text-lg">Password Admin</h2>
          </div>
          <p className="mt-2 font-body text-sm text-ink/60 dark:text-cream/60">
            Akun admin saat ini pakai satu kredensial tunggal yang
            disimpan di environment variable server (bukan tabel
            pengguna di database), jadi belum ada form ganti password
            lewat dashboard ini.
          </p>
          <p className="mt-3 font-body text-xs text-ink/40 dark:text-cream/40">
            Cara ganti manual: generate hash baru lewat{" "}
            <code className="rounded bg-copper/10 px-1.5 py-0.5">
              bcryptjs
            </code>
            , lalu update{" "}
            <code className="rounded bg-copper/10 px-1.5 py-0.5">
              ADMIN_PASSWORD_HASH
            </code>{" "}
            di{" "}
            <code className="rounded bg-copper/10 px-1.5 py-0.5">
              .env.local
            </code>{" "}
            (lokal) atau Environment Variables (Vercel), lalu restart
            server.
          </p>
        </section>
      </div>
    </div>
  );
}
