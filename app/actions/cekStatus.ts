"use server";

import { supabaseServer } from "@/lib/supabase/server";
import type { Peminjaman } from "@/types/peminjaman";

export type HasilCek = {
  ditemukan: boolean;
  data: Peminjaman | null;
  pesan: string;
};

export async function cekStatus(
  _sebelum: HasilCek,
  formData: FormData
): Promise<HasilCek> {
  const nomor = Number(formData.get("nomor"));
  const nama = String(formData.get("peminjam") ?? "").trim();

  if (!nomor || nomor <= 0 || !nama)
    return { ditemukan: false, data: null, pesan: "Nomor dan nama peminjam wajib diisi." };

  const { data, error } = await supabaseServer
    .from("peminjaman")
    .select("*, ruang(nama)")
    .eq("id", nomor)
    .maybeSingle();

  if (error || !data)
    return { ditemukan: false, data: null, pesan: "Permohonan tidak ditemukan." };

  // Cocokkan nama — pesan galat sama untuk salah nomor atau salah nama (tidak bocorkan keberadaan nomor)
  if (data.peminjam.toLowerCase() !== nama.toLowerCase())
    return { ditemukan: false, data: null, pesan: "Permohonan tidak ditemukan." };

  return { ditemukan: true, data: data as Peminjaman, pesan: "" };
}
