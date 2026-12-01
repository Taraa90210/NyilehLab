import { supabaseServer } from "@/lib/supabase/server";
import { pastikanAdmin } from "@/lib/session";
import PermohonanTable from "@/components/admin/PermohonanTable";
import StatusFilter from "@/components/admin/StatusFilter";
import { Suspense } from "react";
import type { Peminjaman } from "@/types/peminjaman";

export const instant = false;

type Props = { searchParams: Promise<{ status?: string }> };

export default async function AdminPage({ searchParams }: Props) {
  await pastikanAdmin();
  const { status } = await searchParams;

  let query = supabaseServer
    .from("peminjaman")
    .select("*, ruang(nama)")
    .order("dibuat", { ascending: false });

  if (status === "menunggu" || status === "disetujui" || status === "ditolak") {
    query = query.eq("status", status);
  }

  const { data } = await query;
  const peminjaman = (data ?? []) as unknown as (Peminjaman & { ruang: { nama: string } })[];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Daftar Permohonan</h1>
      <Suspense>
        <StatusFilter />
      </Suspense>
      <PermohonanTable peminjaman={peminjaman} />
    </div>
  );
}
