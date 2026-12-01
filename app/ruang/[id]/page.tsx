import { supabasePublik } from "@/lib/supabase/publik";
import { supabaseServer } from "@/lib/supabase/server";
import RuangDetail from "@/components/ruang/RuangDetail";
import JadwalRuangList from "@/components/ruang/JadwalRuangList";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import type { Ruang } from "@/types/ruang";
import type { PeminjamanPublik } from "@/types/peminjaman";
import { cacheTag } from "next/cache";

export const instant = true;

type Props = { params: Promise<{ id: string }> };

async function getRuangById(ruangId: number): Promise<Ruang | null> {
  "use cache";
  cacheTag("ruang");
  const { data } = await supabasePublik
    .from("ruang")
    .select("*")
    .eq("id", ruangId)
    .eq("aktif", true)
    .maybeSingle();
  return (data as Ruang | null) ?? null;
}

async function getJadwalRuang(ruangId: number): Promise<PeminjamanPublik[]> {
  "use cache";
  cacheTag("jadwal");
  const { data } = await supabaseServer
    .from("peminjaman")
    .select("id, ruang_id, keperluan, tanggal, mulai, selesai, jumlah_orang, status, alasan_tolak, dibuat")
    .eq("ruang_id", ruangId)
    .eq("status", "disetujui")
    .order("tanggal")
    .order("mulai");
  return (data ?? []) as PeminjamanPublik[];
}

async function RuangDetailContent({ params }: Props) {
  const { id } = await params;
  const ruangId = Number(id);
  if (!Number.isInteger(ruangId) || ruangId <= 0) notFound();

  const [ruangData, jadwalData] = await Promise.all([
    getRuangById(ruangId),
    getJadwalRuang(ruangId),
  ]);

  if (!ruangData) notFound();

  return (
    <>
      <RuangDetail ruang={ruangData} />
      <section>
        <h2 className="mb-4 text-xl font-semibold tracking-tight">Jadwal Disetujui</h2>
        <JadwalRuangList jadwal={jadwalData} />
      </section>
    </>
  );
}

export default function RuangDetailPage({ params }: Props) {
  return (
    <div className="space-y-8">
      <Suspense>
        <RuangDetailContent params={params} />
      </Suspense>
    </div>
  );
}
