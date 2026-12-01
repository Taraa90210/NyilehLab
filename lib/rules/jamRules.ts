// Validasi aturan jam: 07:00–17:00, selesai > mulai, durasi ≤ 3 jam.

function toMenit(jam: string): number {
  const [h, m] = jam.split(":").map(Number);
  return h * 60 + m;
}

export function validasiJam(mulai: string, selesai: string): string | null {
  const m = toMenit(mulai);
  const s = toMenit(selesai);
  if (m < toMenit("07:00") || s > toMenit("17:00"))
    return "Jam harus antara 07:00 dan 17:00.";
  if (s <= m) return "Jam selesai harus setelah jam mulai.";
  if (s - m > 180) return "Durasi maksimal 3 jam.";
  return null;
}
