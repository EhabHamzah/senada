"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import bcrypt from "bcryptjs";
import {
  createSessionToken,
  SESSION_COOKIE_NAME,
  SESSION_MAX_AGE,
} from "./session";

export interface LoginState {
  error?: string;
}

/**
 * Auth single-admin via env var — BUKAN sistem multi-user. Kalau nanti
 * backend/database sungguhan ada, ini harus diganti user table +
 * pengecekan role per-user.
 */
export async function loginAction(
  _prevState: LoginState,
  formData: FormData
): Promise<LoginState> {
  const username = formData.get("username");
  const password = formData.get("password");

  if (
    typeof username !== "string" ||
    typeof password !== "string" ||
    !username ||
    !password
  ) {
    return { error: "Username dan password wajib diisi." };
  }

  const adminUsername = process.env.ADMIN_USERNAME;
  const adminPasswordHash = process.env.ADMIN_PASSWORD_HASH;

  if (!adminUsername || !adminPasswordHash) {
    // Kesalahan konfigurasi server (env var belum di-set) — jangan
    // bocorkan detail ini ke user, cukup log di server.
    console.error(
      "ADMIN_USERNAME / ADMIN_PASSWORD_HASH belum di-set di .env.local"
    );
    return { error: "Konfigurasi server belum lengkap. Hubungi admin." };
  }

  console.error("DEBUG username dari form:", JSON.stringify(username));
  console.error("DEBUG adminUsername dari env:", JSON.stringify(adminUsername));
  console.error("DEBUG password dari form:", JSON.stringify(password));
  console.error("DEBUG hash dari env (60 char?):", adminPasswordHash.length, JSON.stringify(adminPasswordHash));

  console.error("DEBUG panjang hash dari env:", adminPasswordHash.length);
  console.error("DEBUG isi hash dari env:", JSON.stringify(adminPasswordHash));

  const isUsernameValid = username === adminUsername;
  // bcrypt.compare timing-safe untuk perbandingan password. Tetap
  // dijalankan meski username salah, supaya waktu respons tidak
  // membocorkan apakah username yang dicoba valid atau tidak.
  const isPasswordValid = await bcrypt.compare(password, adminPasswordHash);

  if (!isUsernameValid || !isPasswordValid) {
    return { error: "Username atau password salah." };
  }

  const token = await createSessionToken();
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_MAX_AGE,
  });

  redirect("/dashboard");
}

export async function logoutAction(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE_NAME);
  redirect("/login");
}
