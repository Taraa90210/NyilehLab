"use server";

import { supabaseServer } from "@/lib/supabase/server";
import { supabasePublik } from "@/lib/supabase/publik";
import { peminjamanSchema } from "@/lib/validation/peminjamanSchema";
import { validasiTanggal } from "@/lib/rules/tanggalRules";
import { validasiJam } from "@/lib/rules/jamRules";
import { adaBentrok } from "@/lib/rules/bentrokRules";
import { terjemahGalatDB } from "@/lib/errors/pesanGalat";

export type HasilAjukan = {
  berhasil: boolean;
  nomorPermohonan?: number;
  pesan: string;
  galat: Partial<Record<string, string>>;
  isian: Partial<Record<string, string>>;
};

const awal: HasilAjukan = { berhasil: false, pesan: "", galat: {}, isian: {} };
export { awal as awalAjukan };

export async function ajukanPeminjaman(
  _sebelum: HasilAjukan,
  formData: FormData
): Promise<HasilAjukan> {
  const raw = {
    ruang_id: formData.get("ruang_id"),
    peminjam: formData.get("peminjam"),
    keperluan: formData.get("keperluan"),
    tanggal: formData.get("tanggal"),
    mulai: formData.get("mulai"),
    selesai: formData.get("selesai"),
    jumlah_orang: formData.get("jumlah_orang"),
  };

  // Simpan isian agar tidak hilang saat galat
  const isian: Record<string, string> = Object.fromEntries(
    Object.entries(raw).map(([k, v]) => [k, String(v ?? "")])
  );

  // Validasi Zod
  const parsed = peminjamanSchema.safeParse(raw);
  if (!parsed.success) {
    const galat: Record<string, string> = {};
    for (const e of parsed.error.issues) galat[String(e.path[0])] = e.message;
    return { berhasil: false, pesan: "", galat, isian };
  }

  const d = parsed.data;

  // Validasi aturan bisnis server
  const galatTanggal = validasiTanggal(d.tanggal);
  if (galatTanggal) return { berhasil: false, pesan: "", galat: { tanggal: galatTanggal }, isian };

  const galatJam = validasiJam(d.mulai, d.selesai);
  if (galatJam) return { berhasil: false, pesan: "", galat: { mulai: galatJam }, isian };

  // Pastikan ruang aktif
  const { data: ruangData } = await supabasePublik
    .from("ruang")
    .select("kapasitas, aktif")
    .eq("id", d.ruang_id)
    .maybeSingle();

  if (!ruangData || !ruangData.aktif)
    return { berhasil: false, pesan: "Ruang tidak aktif atau tidak ditemukan.", galat: {}, isian };

  if (d.jumlah_orang > ruangData.kapasitas)
    return {
      berhasil: false,
      pesan: `Jumlah orang melebihi kapasitas ruang (maks ${ruangData.kapasitas}).`,
      galat: { jumlah_orang: `Maksimal ${ruangData.kapasitas} orang.` },
      isian,
    };

  // Cek bentrok dengan yang sudah disetujui (server-side, DB juga guard via exclusion constraint)
  const { data: jadwal } = await supabaseServer
    .from("peminjaman")
    .select("mulai, selesai")
    .eq("ruang_id", d.ruang_id)
    .eq("tanggal", d.tanggal)
    .eq("status", "disetujui");

  if (jadwal) {
    for (const j of jadwal) {
      if (adaBentrok(d.mulai, d.selesai, j.mulai, j.selesai)) {
        return {
          berhasil: false,
          pesan: "Jadwal bentrok dengan peminjaman yang sudah disetujui.",
          galat: {},
          isian,
        };
      }
    }
  }

  // Insert
  const { data: inserted, error } = await supabaseServer
    .from("peminjaman")
    .insert({
      ruang_id: d.ruang_id,
      peminjam: d.peminjam,
      keperluan: d.keperluan,
      tanggal: d.tanggal,
      mulai: d.mulai,
      selesai: d.selesai,
      jumlah_orang: d.jumlah_orang,
    })
    .select("id")
    .single();

  if (error) {
    return {
      berhasil: false,
      pesan: terjemahGalatDB(error.message),
      galat: {},
      isian,
    };
  }

  return {
    berhasil: true,
    nomorPermohonan: inserted.id,
    pesan: `Permohonan berhasil diajukan. Nomor permohonan Anda: #${inserted.id}`,
    galat: {},
    isian: {},
  };
}
