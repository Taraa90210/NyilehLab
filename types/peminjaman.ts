export type StatusPeminjaman = "menunggu" | "disetujui" | "ditolak";

export type Peminjaman = {
  id: number;
  ruang_id: number;
  peminjam: string;
  keperluan: string;
  tanggal: string; // YYYY-MM-DD
  mulai: string;   // HH:MM
  selesai: string; // HH:MM
  jumlah_orang: number;
  status: StatusPeminjaman;
  alasan_tolak: string | null;
  dibuat: string;
};

// Versi publik: tanpa nama peminjam
export type PeminjamanPublik = Omit<Peminjaman, "peminjam">;
