import { supabasePublik } from "@/lib/supabase/publik";
import RuangList from "@/components/ruang/RuangList";
import RuangFilter from "@/components/ruang/RuangFilter";
import { Suspense } from "react";
import type { Ruang } from "@/types/ruang";

export const instant = false;

type Props = { searchParams: Promise<{ jenis?: string }> };

export default async function RuangPage({ searchParams }: Props) {
  const { jenis } = await searchParams;

  let query = supabasePublik.from("ruang").select("*").eq("aktif", true).order("nama");
  if (jenis === "lab" || jenis === "kelas" || jenis === "aula") {
    query = query.eq("jenis", jenis);
  }

  const { data, error } = await query;
  const ruangList: Ruang[] = error ? [] : (data as Ruang[]);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Daftar Ruang</h1>
      <Suspense>
        <RuangFilter />
      </Suspense>
      <RuangList ruangList={ruangList} />
    </div>
  );
}
