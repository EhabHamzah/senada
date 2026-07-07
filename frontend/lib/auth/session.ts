import { SignJWT, jwtVerify, type JWTPayload } from "jose";

export const SESSION_COOKIE_NAME = "senada-session";
const SESSION_DURATION_SECONDS = 60 * 60 * 24 * 7; // 7 hari
export const SESSION_MAX_AGE = SESSION_DURATION_SECONDS;

export interface SessionPayload extends JWTPayload {
  role: "admin";
}

/**
 * PENTING: fungsi di file ini dipanggil dari DUA runtime berbeda —
 * `lib/auth/actions.ts` (Node.js runtime, saat login) dan `proxy.ts`
 * (Edge Runtime, tiap request ke /dashboard). `jose` sengaja dipilih
 * (bukan `jsonwebtoken`) karena pakai Web Crypto API yang jalan di
 * KEDUANYA — `jsonwebtoken` akan crash di Edge Runtime karena butuh
 * Node `crypto` module yang tidak tersedia di sana.
 */
function getSecretKey(): Uint8Array {
  const secret = process.env.SESSION_SECRET;

  if (!secret || secret.length < 32) {
    throw new Error(
      "SESSION_SECRET belum di-set atau kurang dari 32 karakter. " +
        "Generate dengan: node -e \"console.log(require('crypto').randomBytes(32).toString('hex'))\" " +
        "lalu taruh di .env.local (lihat .env.local.example)."
    );
  }

  return new TextEncoder().encode(secret);
}

export async function createSessionToken(): Promise<string> {
  const payload: SessionPayload = { role: "admin" };

  return new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${SESSION_DURATION_SECONDS}s`)
    .sign(getSecretKey());
}

export async function verifySessionToken(
  token: string
): Promise<SessionPayload | null> {
  try {
    const { payload } = await jwtVerify(token, getSecretKey());

    if (payload.role !== "admin") {
      return null;
    }

    return { role: "admin" };
  } catch {
    // Token invalid, expired, atau signature tidak cocok — semua
    // dianggap "tidak ada sesi valid", bukan error yang perlu dilempar.
    return null;
  }
}
