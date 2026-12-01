import { supabasePublik } from "@/lib/supabase/publik";
import PinjamForm from "@/components/peminjaman/PinjamForm";
import { Suspense } from "react";
import type { Ruang } from "@/types/ruang";
import { cacheTag } from "next/cache";

export const instant = true;

type Props = { searchParams: Promise<{ ruang_id?: string }> };

async function getRuangAktif(): Promise<Ruang[]> {
  "use cache";
  cacheTag("ruang");
  const { data } = await supabasePublik
    .from("ruang")
    .select("*")
    .eq("aktif", true)
    .order("nama");
  return (data ?? []) as Ruang[];
}

async function PinjamContent({ searchParams }: Props) {
  const { ruang_id } = await searchParams;
  const ruangList = await getRuangAktif();
  return (
    <PinjamForm
      ruangList={ruangList}
      defaultRuangId={ruang_id ? Number(ruang_id) : undefined}
    />
  );
}

export default function PinjamPage({ searchParams }: Props) {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Ajukan Peminjaman</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Isi formulir di bawah. Pastikan tanggal adalah hari kerja dan jam antara 07:00–17:00.
        </p>
      </div>
      <Suspense>
        <PinjamContent searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
