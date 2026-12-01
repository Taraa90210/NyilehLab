import { supabaseServer } from "@/lib/supabase/server";
import JadwalPublikTable from "@/components/peminjaman/JadwalPublikTable";
import type { PeminjamanPublik } from "@/types/peminjaman";

export const instant = false;

export default async function PeminjamanPage() {
  const { data, error } = await supabaseServer
    .from("peminjaman")
    .select("id, ruang_id, keperluan, tanggal, mulai, selesai, jumlah_orang, status, alasan_tolak, dibuat, ruang(nama)")
    .eq("status", "disetujui")
    .order("tanggal")
    .order("mulai");

  const list = error ? [] : (data as unknown as PeminjamanPublik[]);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Jadwal Peminjaman Disetujui</h1>
      <JadwalPublikTable peminjaman={list} />
    </div>
  );
}
