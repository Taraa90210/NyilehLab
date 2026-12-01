"use server";

import { supabaseServer } from "@/lib/supabase/server";
import { pastikanAdmin } from "@/lib/session";
import { revalidateTag } from "next/cache";

export async function tolakPeminjaman(
  id: number,
  alasan: string
): Promise<{ ok: boolean; pesan: string }> {
  await pastikanAdmin();

  if (!alasan || alasan.trim().length < 5)
    return { ok: false, pesan: "Alasan penolakan minimal 5 huruf." };

  const { error } = await supabaseServer
    .from("peminjaman")
    .update({ status: "ditolak", alasan_tolak: alasan.trim() })
    .eq("id", id)
    .eq("status", "menunggu");

  if (error) return { ok: false, pesan: "Gagal menolak permohonan." };

  revalidateTag("jadwal", { expire: 0 });
  return { ok: true, pesan: "Permohonan ditolak." };
}
