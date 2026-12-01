"use server";

import { supabaseServer } from "@/lib/supabase/server";
import { pastikanAdmin } from "@/lib/session";
import { terjemahGalatDB } from "@/lib/errors/pesanGalat";
import { revalidatePath } from "next/cache";

export async function setujuiPeminjaman(id: number): Promise<{ ok: boolean; pesan: string }> {
  await pastikanAdmin();

  // Cek apakah masih menunggu
  const { data: pem } = await supabaseServer
    .from("peminjaman")
    .select("status, ruang_id, tanggal, mulai, selesai")
    .eq("id", id)
    .single();

  if (!pem) return { ok: false, pesan: "Permohonan tidak ditemukan." };
  if (pem.status !== "menunggu")
    return { ok: false, pesan: "Permohonan sudah diproses sebelumnya." };

  const { error } = await supabaseServer
    .from("peminjaman")
    .update({ status: "disetujui" })
    .eq("id", id);

  if (error) return { ok: false, pesan: terjemahGalatDB(error.message) };

  revalidatePath("/admin");
  revalidatePath("/peminjaman");
  revalidatePath(`/ruang/${pem.ruang_id}`);
  return { ok: true, pesan: "Permohonan disetujui." };
}
