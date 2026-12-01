import { supabasePublik } from "@/lib/supabase/publik";
import RuangList from "@/components/ruang/RuangList";
import RuangFilter from "@/components/ruang/RuangFilter";
import { Suspense } from "react";
import type { Ruang } from "@/types/ruang";
import { cacheTag } from "next/cache";

export const instant = true;

type Props = { searchParams: Promise<{ jenis?: string }> };

async function getRuangList(jenis: string | undefined): Promise<Ruang[]> {
  "use cache";
  cacheTag("ruang");
  let query = supabasePublik.from("ruang").select("*").eq("aktif", true).order("nama");
  if (jenis === "lab" || jenis === "kelas" || jenis === "aula") {
    query = query.eq("jenis", jenis);
  }
  const { data, error } = await query;
  return error ? [] : (data as Ruang[]);
}

async function RuangContent({ searchParams }: Props) {
  const { jenis } = await searchParams;
  const ruangList = await getRuangList(jenis);
  return (
    <>
      <RuangFilter />
      <RuangList ruangList={ruangList} />
    </>
  );
}

export default function RuangPage({ searchParams }: Props) {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold tracking-tight">Daftar Ruang</h1>
      <Suspense>
        <RuangContent searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
