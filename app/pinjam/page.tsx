import { supabasePublik } from "@/lib/supabase/publik";
import PinjamForm from "@/components/peminjaman/PinjamForm";
import type { Ruang } from "@/types/ruang";

export const instant = false;

type Props = { searchParams: Promise<{ ruang_id?: string }> };

export default async function PinjamPage({ searchParams }: Props) {
  const { ruang_id } = await searchParams;

  const { data } = await supabasePublik
    .from("ruang")
    .select("*")
    .eq("aktif", true)
    .order("nama");

  const ruangList = (data ?? []) as Ruang[];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Ajukan Peminjaman</h1>
        <p className="mt-1 text-sm text-gray-500">
          Isi formulir di bawah. Pastikan tanggal adalah hari kerja dan jam antara 07:00–17:00.
        </p>
      </div>
      <PinjamForm ruangList={ruangList} defaultRuangId={ruang_id ? Number(ruang_id) : undefined} />
    </div>
  );
}
