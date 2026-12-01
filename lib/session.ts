import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { NAMA_COOKIE, tokenSah, buatToken, UMUR_SESI } from "@/lib/token";

export { NAMA_COOKIE, tokenSah, buatToken, UMUR_SESI };

export async function pastikanAdmin(): Promise<void> {
  const token = (await cookies()).get(NAMA_COOKIE)?.value;
  if (!(await tokenSah(token))) redirect("/login");
}
