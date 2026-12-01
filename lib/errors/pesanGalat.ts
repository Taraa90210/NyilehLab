// Terjemahkan pesan galat dari Supabase/PostgreSQL ke pesan ramah.

export function terjemahGalatDB(pesan: string): string {
  if (pesan.includes("pem_tanpa_bentrok") || pesan.includes("exclusion constraint"))
    return "Jadwal bentrok dengan peminjaman yang sudah disetujui.";
  if (pesan.includes("Ruang tidak aktif"))
    return "Ruang tidak aktif dan tidak bisa dipinjam.";
  if (pesan.includes("melebihi kapasitas"))
    return pesan; // sudah ramah dari trigger
  if (pesan.includes("tidak boleh lampau"))
    return "Tanggal peminjaman tidak boleh lampau.";
  if (pesan.includes("paling jauh 60 hari"))
    return "Tanggal peminjaman paling jauh 60 hari ke depan.";
  if (pesan.includes("violates foreign key") && pesan.includes("peminjaman"))
    return "Ruang tidak dapat dihapus karena masih memiliki data peminjaman. Nonaktifkan ruang sebagai gantinya.";
  if (pesan.includes("ruang_nama_panjang") || pesan.includes("unique") && pesan.includes("ruang"))
    return "Nama ruang sudah dipakai atau tidak valid.";
  if (pesan.includes("pem_alasan_tolak"))
    return "Alasan penolakan minimal 5 huruf.";
  return "Terjadi kesalahan. Silakan coba lagi.";
}
