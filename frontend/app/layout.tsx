import type { Metadata } from "next";
import { Roboto, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/providers/ThemeProvider";
import { CartHydration } from "@/components/customer/CartHydration";
import "./globals.css";

// Font display — Roboto. Awalnya weight 100 italic (permintaan awal),
// tapi ternyata terlalu tipis/kecil untuk headline yang jelas terbaca
// (lihat referensi visual yang dikasih user: bold, upright, besar).
// Sekarang load weight 400 (teks font-display non-heading) + 700 (semua
// heading, via class `font-bold`) — REAL bold font file, bukan hasil
// sintesis palsu browser dari 400 kalau cuma load satu weight.
const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal"],
});

// Font body — pengganti Apercu Pro (berlisensi, tidak bisa di-hotlink).
// Plus Jakarta Sans dipilih karena karakter humanist grotesque-nya paling
// dekat secara visual, dan gratis (lisensi OFL via Google Fonts).
const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

const jbMono = JetBrains_Mono({
  variable: "--font-jbmono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Senada — Single Origin Nusantara",
  description:
    "Kopi single origin dari kebun Nusantara, disangrai dalam batch kecil setiap minggu.",
};

// Script inline ini sengaja dijalankan sebelum hydration (bukan di
// useEffect) supaya kelas "dark" sudah terpasang saat first paint.
// Tanpa ini akan ada flash tema salah (FOUC) tiap kali preferensi
// tersimpan adalah dark mode tapi HTML awal dirender tanpa kelasnya.
const noFlashThemeScript = `
(function() {
  try {
    var stored = localStorage.getItem('senada-theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    var theme = stored || (prefersDark ? 'dark' : 'light');
    if (theme === 'dark') document.documentElement.classList.add('dark');
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${roboto.variable} ${plusJakartaSans.variable} ${jbMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: noFlashThemeScript }} />
      </head>
      <body className="min-h-full flex flex-col font-body">
        <ThemeProvider>
          <CartHydration />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
