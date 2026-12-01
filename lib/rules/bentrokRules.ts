// Cek bentrok di sisi server sebelum insert.
// Rentang setengah terbuka [mulai, selesai): 10:00–11:00 dan 11:00–12:00 tidak bentrok.

function toMenit(jam: string): number {
  const [h, m] = jam.split(":").map(Number);
  return h * 60 + m;
}

/** Apakah dua rentang waktu [a_mulai, a_selesai) dan [b_mulai, b_selesai) bertumbukan? */
export function adaBentrok(
  aMulai: string,
  aSelesai: string,
  bMulai: string,
  bSelesai: string
): boolean {
  return toMenit(aMulai) < toMenit(bSelesai) && toMenit(aSelesai) > toMenit(bMulai);
}
