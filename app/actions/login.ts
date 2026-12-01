"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { NAMA_COOKIE, UMUR_SESI, buatToken } from "@/lib/session";

export type HasilLogin = { pesan: string };

export async function masuk(
  _sebelum: HasilLogin,
  formData: FormData
): Promise<HasilLogin> {
  const sandi = String(formData.get("sandi") ?? "");
  const dari = String(formData.get("dari") ?? "");

  if (sandi !== process.env.ADMIN_PASSWORD) {
    return { pesan: "Kata sandi salah." };
  }

  (await cookies()).set(NAMA_COOKIE, await buatToken(), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: UMUR_SESI,
  });

  redirect(dari.startsWith("/admin") ? dari : "/admin");
}
