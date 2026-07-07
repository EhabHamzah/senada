import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { verifySessionToken, SESSION_COOKIE_NAME } from "@/lib/auth/session";

/**
 * PENTING: file ini `proxy.ts`, BUKAN `middleware.ts`. Next.js 16
 * me-rename konvensi ini — nama file dan nama fungsi export (`proxy`,
 * bukan `middleware`) berubah, TAPI nama config export TETAP `config`
 * (bukan `proxyConfig` — sempat salah, sudah diverifikasi langsung dari
 * dokumentasi resmi yang ter-bundle di package Next.js 16.2.10 yang
 * terinstall: node_modules/next/dist/docs/01-app/03-api-reference/
 * 03-file-conventions/proxy.md). Kalau nama export config salah,
 * Next.js DIAM-DIAM mengabaikan `matcher` dan menjalankan proxy di
 * SEMUA request (termasuk /login sendiri) — bukan cuma /dashboard.
 * Dikonfirmasi dengan curl test langsung ke dev server, bukan cuma
 * baca dokumentasi.
 *
 * Ini jalan di Edge Runtime, makanya `verifySessionToken` (lib/auth/
 * session.ts) sengaja pakai `jose`, bukan `jsonwebtoken` — lihat
 * komentar lengkap di file itu.
 */
export async function proxy(request: NextRequest) {
  const token = request.cookies.get(SESSION_COOKIE_NAME)?.value;
  const session = token ? await verifySessionToken(token) : null;

  if (!session) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("from", request.nextUrl.pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*"],
};
