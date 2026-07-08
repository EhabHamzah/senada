import Image from "next/image";
import Link from "next/link";
import { AppIcon } from "@/components/ui/AppIcon";
import { ICONS } from "@/lib/icons";
import { galleryImages } from "@/lib/landingData";

export function Footer() {
  return (
    <footer id="kontak" className="border-t border-copper/10 bg-black/[0.02] dark:bg-white/[0.02]">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-6 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link href="/" className="font-display text-xl font-bold text-copper">
            Senada
          </Link>
          <p className="mt-3 font-body text-sm text-ink/60 dark:text-cream/60">
            Single origin Nusantara, disangrai dalam batch kecil setiap
            minggu.
          </p>
        </div>

        <div>
          <h3 className="font-body text-xs font-semibold uppercase tracking-wider text-copper">
            Jam Buka
          </h3>
          <ul className="mt-4 space-y-2 font-body text-sm text-ink/70 dark:text-cream/70">
            <li className="flex justify-between gap-4">
              <span>Senin – Jumat</span>
              <span>08.00 – 21.00</span>
            </li>
            <li className="flex justify-between gap-4">
              <span>Sabtu – Minggu</span>
              <span>09.00 – 22.00</span>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-body text-xs font-semibold uppercase tracking-wider text-copper">
            Kontak
          </h3>
          <ul className="mt-4 space-y-3 font-body text-sm text-ink/70 dark:text-cream/70">
            <li className="flex items-start gap-2">
              <AppIcon icon={ICONS.mapPin} width={15} className="mt-0.5 shrink-0 text-copper" />
              Banjarbaru, Kalimantan Selatan
            </li>
            <li className="flex items-center gap-2">
              <AppIcon icon={ICONS.mail} width={15} className="shrink-0 text-copper" />
              halo@senada.id
            </li>
            <li className="flex items-center gap-2">
              <AppIcon icon={ICONS.phone} width={15} className="shrink-0 text-copper" />
              <a href="https://wa.me/6282357821049" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-copper">
                +62 823-5782-1049
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-body text-xs font-semibold uppercase tracking-wider text-copper">
            Galeri
          </h3>
          <div className="mt-4 grid grid-cols-3 gap-2">
            {galleryImages.slice(0, 6).map((image) => (
              <div
                key={image.id}
                className="relative aspect-square overflow-hidden rounded-lg"
              >
                <Image
                  src={image.imageUrl}
                  alt={image.label}
                  fill
                  className="object-cover"
                  sizes="80px"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-copper/10 py-6 text-center font-body text-xs text-ink/40 dark:text-cream/40">
        © {new Date().getFullYear()} Senada. Seluruh hak cipta dilindungi.
      </div>
    </footer>
  );
}
