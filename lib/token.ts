// Utilitas token yang bisa dipakai di proxy (Edge runtime) maupun server.
// Tidak memakai server-only karena proxy bukan konteks server penuh.

const NAMA_COOKIE = "admin_sesi";
export { NAMA_COOKIE };

export const UMUR_SESI = 60 * 60 * 8; // 8 jam

async function tandatangani(isi: string): Promise<string> {
  const kunci = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(process.env.SESSION_SECRET!),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const hasil = await crypto.subtle.sign(
    "HMAC",
    kunci,
    new TextEncoder().encode(isi)
  );
  return Array.from(new Uint8Array(hasil))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export async function buatToken(): Promise<string> {
  const habis = String(Date.now() + UMUR_SESI * 1000);
  return `${habis}.${await tandatangani(habis)}`;
}

export async function tokenSah(token: string | undefined): Promise<boolean> {
  if (!token) return false;
  const [habis, tanda] = token.split(".");
  if (!habis || !tanda) return false;
  if (!(Number(habis) > Date.now())) return false;
  return tanda === (await tandatangani(habis));
}
