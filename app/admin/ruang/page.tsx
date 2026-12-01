import { supabaseServer } from "@/lib/supabase/server";
import { pastikanAdmin } from "@/lib/session";
import RuangTable from "@/components/admin/RuangTable";
import RuangForm from "@/components/admin/RuangForm";
import type { Ruang } from "@/types/ruang";

export const instant = false;

export default async function AdminRuangPage() {
  await pastikanAdmin();

  const { data } = await supabaseServer.from("ruang").select("*").order("nama");
  const ruangList = (data ?? []) as Ruang[];

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold text-gray-900">Kelola Ruang</h1>

      <section>
        <h2 className="mb-4 text-lg font-semibold text-gray-700">Tambah Ruang Baru</h2>
        <div className="max-w-md rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <RuangForm />
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-lg font-semibold text-gray-700">Semua Ruang</h2>
        <RuangTable ruangList={ruangList} />
      </section>
    </div>
  );
}
