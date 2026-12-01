"use server";

import { supabaseServer } from "@/lib/supabase/server";
import { pastikanAdmin } from "@/lib/session";
import { ruangSchema } from "@/lib/validation/ruangSchema";
import { terjemahGalatDB } from "@/lib/errors/pesanGalat";
import { revalidatePath } from "next/cache";

export type HasilRuang = {
  ok: boolean;
  pesan: string;
  galat?: Partial<Record<string, string>>;
};

export async function tambahRuang(_: HasilRuang, formData: FormData): Promise<HasilRuang> {
  await pastikanAdmin();
  const parsed = ruangSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    const galat: Record<string, string> = {};
    for (const e of parsed.error.issues) galat[String(e.path[0])] = e.message;
    return { ok: false, pesan: "", galat };
  }
  const { error } = await supabaseServer.from("ruang").insert(parsed.data);
  if (error) return { ok: false, pesan: terjemahGalatDB(error.message) };
  revalidatePath("/admin/ruang");
  revalidatePath("/ruang");
  return { ok: true, pesan: "Ruang berhasil ditambahkan." };
}

export async function ubahRuang(id: number, _: HasilRuang, formData: FormData): Promise<HasilRuang> {
  await pastikanAdmin();
  const parsed = ruangSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    const galat: Record<string, string> = {};
    for (const e of parsed.error.issues) galat[String(e.path[0])] = e.message;
    return { ok: false, pesan: "", galat };
  }
  const { error } = await supabaseServer.from("ruang").update(parsed.data).eq("id", id);
  if (error) return { ok: false, pesan: terjemahGalatDB(error.message) };
  revalidatePath("/admin/ruang");
  revalidatePath("/ruang");
  revalidatePath(`/ruang/${id}`);
  return { ok: true, pesan: "Ruang berhasil diubah." };
}

export async function toggleAktifRuang(id: number, aktifSekarang: boolean): Promise<HasilRuang> {
  await pastikanAdmin();
  const { error } = await supabaseServer
    .from("ruang")
    .update({ aktif: !aktifSekarang })
    .eq("id", id);
  if (error) return { ok: false, pesan: terjemahGalatDB(error.message) };
  revalidatePath("/admin/ruang");
  revalidatePath("/ruang");
  return { ok: true, pesan: aktifSekarang ? "Ruang dinonaktifkan." : "Ruang diaktifkan." };
}

export async function hapusRuang(id: number): Promise<HasilRuang> {
  await pastikanAdmin();
  const { error } = await supabaseServer.from("ruang").delete().eq("id", id);
  if (error) return { ok: false, pesan: terjemahGalatDB(error.message) };
  revalidatePath("/admin/ruang");
  revalidatePath("/ruang");
  return { ok: true, pesan: "Ruang berhasil dihapus." };
}
