import { supabasePublik } from "@/lib/supabase/publik";
import { supabaseServer } from "@/lib/supabase/server";
import RuangDetail from "@/components/ruang/RuangDetail";
import JadwalRuangList from "@/components/ruang/JadwalRuangList";
import { notFound } from "next/navigation";
import type { Ruang } from "@/types/ruang";
import type { PeminjamanPublik } from "@/types/peminjaman";

export const instant = false;

type Props = { params: Promise<{ id: string }> };

export default async function RuangDetailPage({ params }: Props) {
  const { id } = await params;
  const ruangId = Number(id);
  if (!Number.isInteger(ruangId) || ruangId <= 0) notFound();

  const [{ data: ruangData }, { data: jadwalData }] = await Promise.all([
    supabasePublik.from("ruang").select("*").eq("id", ruangId).eq("aktif", true).maybeSingle(),
    supabaseServer
      .from("peminjaman")
      .select("id, ruang_id, keperluan, tanggal, mulai, selesai, jumlah_orang, status, alasan_tolak, dibuat")
      .eq("ruang_id", ruangId)
      .eq("status", "disetujui")
      .order("tanggal")
      .order("mulai"),
  ]);

  if (!ruangData) notFound();

  return (
    <div className="space-y-8">
      <RuangDetail ruang={ruangData as Ruang} />
      <section>
        <h2 className="mb-4 text-xl font-semibold text-gray-800">Jadwal Disetujui</h2>
        <JadwalRuangList jadwal={(jadwalData ?? []) as PeminjamanPublik[]} />
      </section>
    </div>
  );
}
