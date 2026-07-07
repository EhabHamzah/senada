import { Icon, type IconProps } from "@iconify/react";

/**
 * Wrapper tipis di atas `<Icon>` bawaan `@iconify/react`. Satu-satunya
 * tugasnya: pasang `ssr` default `true` supaya tiap pemakaian icon di
 * project ini otomatis render sinkron di server (tidak nunggu mount di
 * client), sesuai rekomendasi resmi Iconify untuk mencegah hydration
 * flash — daripada mengandalkan tiap developer ingat pasang prop itu
 * manual di setiap pemanggilan.
 *
 * `props.icon` di sini SELALU berupa objek data (dari `lib/icons.ts`),
 * bukan string nama icon — supaya tidak ada jalur kode yang diam-diam
 * memicu fetch ke API publik Iconify.
 */
export function AppIcon(props: IconProps) {
  return <Icon ssr {...props} />;
}
