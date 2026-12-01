// Validasi aturan tanggal di sisi server
// Tanggal selalu diperlakukan sebagai string YYYY-MM-DD → bandingkan UTC agar tidak tergeser zona waktu.

/** Kembalikan string tanggal hari ini dalam format YYYY-MM-DD (UTC). */
export function hariIniISO(): string {
  return new Date().toISOString().slice(0, 10);
}

/** Apakah tanggal (YYYY-MM-DD) jatuh pada hari kerja (Senin–Jumat)? */
export function isHariKerja(tanggal: string): boolean {
  const hari = new Date(`${tanggal}T00:00:00Z`).getUTCDay(); // 0=Minggu, 6=Sabtu
  return hari >= 1 && hari <= 5;
}

/** Apakah tanggal tidak lampau (≥ hari ini)? */
export function isTidakLampau(tanggal: string): boolean {
  return tanggal >= hariIniISO();
}

/** Apakah tanggal tidak lebih dari 60 hari ke depan? */
export function isTidakTerlampauJauh(tanggal: string): boolean {
  const batas = new Date();
  batas.setUTCDate(batas.getUTCDate() + 60);
  return tanggal <= batas.toISOString().slice(0, 10);
}

/** Validasi semua aturan tanggal sekaligus. Kembalikan pesan galat atau null. */
export function validasiTanggal(tanggal: string): string | null {
  if (!isTidakLampau(tanggal)) return "Tanggal tidak boleh lampau.";
  if (!isTidakTerlampauJauh(tanggal)) return "Tanggal paling jauh 60 hari ke depan.";
  if (!isHariKerja(tanggal)) return "Tanggal harus hari kerja (Senin–Jumat).";
  return null;
}
