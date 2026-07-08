import type { IconifyIcon } from "@iconify/react";
import award from "@iconify-icons/lucide/award";
import calendarCheck from "@iconify-icons/lucide/calendar-check";
import checkCircle from "@iconify-icons/lucide/check-circle";
import chevronDown from "@iconify-icons/lucide/chevron-down";
import chevronLeft from "@iconify-icons/lucide/chevron-left";
import chevronRight from "@iconify-icons/lucide/chevron-right";
import clock from "@iconify-icons/lucide/clock";
import coffee from "@iconify-icons/lucide/coffee";
import eye from "@iconify-icons/lucide/eye";
import eyeOff from "@iconify-icons/lucide/eye-off";
import facebook from "@iconify-icons/lucide/facebook";
import instagram from "@iconify-icons/lucide/instagram";
import layoutDashboard from "@iconify-icons/lucide/layout-dashboard";
import logOut from "@iconify-icons/lucide/log-out";
import mail from "@iconify-icons/lucide/mail";
import mapPin from "@iconify-icons/lucide/map-pin";
import menu from "@iconify-icons/lucide/menu";
import messageCircle from "@iconify-icons/lucide/message-circle";
import minus from "@iconify-icons/lucide/minus";
import moon from "@iconify-icons/lucide/moon";
import pencil from "@iconify-icons/lucide/pencil";
import phone from "@iconify-icons/lucide/phone";
import plus from "@iconify-icons/lucide/plus";
import quote from "@iconify-icons/lucide/quote";
import settings from "@iconify-icons/lucide/settings";
import shoppingBag from "@iconify-icons/lucide/shopping-bag";
import star from "@iconify-icons/lucide/star";
import sun from "@iconify-icons/lucide/sun";
import trash2 from "@iconify-icons/lucide/trash-2";
import trendingUp from "@iconify-icons/lucide/trending-up";
import twitter from "@iconify-icons/lucide/twitter";
import users from "@iconify-icons/lucide/users";
import x from "@iconify-icons/lucide/x";
import youtube from "@iconify-icons/lucide/youtube";
import arrowRight from "@iconify-icons/lucide/arrow-right";

/**
 * Satu tempat terpusat untuk semua icon data yang dipakai project ini.
 *
 * Kenapa import per-icon dari `@iconify-icons/lucide/{nama}` (bukan
 * `import { Icon } from "@iconify/react"` dengan nama string seperti
 * `"lucide:coffee"`)? Karena mode string-name butuh fetch ke API publik
 * Iconify (api.iconify.design) saat runtime — ada delay render, gagal
 * kalau offline, dan tidak SSR-safe. Import langsung seperti ini
 * membundel data SVG-nya saat build (tree-shaken per icon, bukan seluruh
 * set Lucide yang ribuan icon), tanpa network call sama sekali, dan bisa
 * di-render sinkron di server (lihat `components/ui/AppIcon.tsx`).
 *
 * Kenapa masih pakai icon set Lucide (bukan ganti gaya visual)?
 * Migrasinya soal tooling (lepas dari package `lucide-react`, pindah ke
 * Iconify supaya bisa akses 200+ icon set lain kapan saja tanpa install
 * package baru), bukan soal ganti tampilan icon yang sudah ada. Kalau
 * nanti mau icon set lain, tinggal `npm install @iconify-icons/{set}`
 * dan tambah import di sini — call site (`<AppIcon icon={ICONS.x} />`)
 * tidak perlu berubah.
 */
export const ICONS = {
  arrowRight,
  award,
  calendarCheck,
  checkCircle,
  chevronDown,
  chevronLeft,
  chevronRight,
  clock,
  coffee,
  eye,
  eyeOff,
  facebook,
  instagram,
  layoutDashboard,
  logOut,
  mail,
  mapPin,
  menu,
  messageCircle,
  minus,
  moon,
  pencil,
  phone,
  plus,
  quote,
  settings,
  shoppingBag,
  star,
  sun,
  trash2,
  trendingUp,
  twitter,
  users,
  x,
  youtube,
} satisfies Record<string, IconifyIcon>;

export type IconName = keyof typeof ICONS;
