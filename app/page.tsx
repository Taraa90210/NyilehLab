import { supabasePublik } from "@/lib/supabase/publik";
import RuangList from "@/components/ruang/RuangList";
import Link from "next/link";
import type { Ruang } from "@/types/ruang";

export const instant = false;

export default async function BerandaPage() {
  const { data, error } = await supabasePublik
    .from("ruang")
    .select("*")
    .eq("aktif", true)
    .order("nama");

  const ruangList: Ruang[] = error ? [] : (data as Ruang[]);

  return (
    <div className="space-y-8">
      <section className="rounded-2xl bg-blue-600 px-8 py-12 text-white">
        <h1 className="text-3xl font-bold">PinjamLab</h1>
        <p className="mt-2 max-w-xl text-blue-100">
          Sistem peminjaman ruang dan laboratorium sekolah. Lihat ketersediaan, ajukan
          permohonan, dan pantau status — tanpa perlu datang ke kantor.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/pinjam"
            className="rounded-lg bg-white px-5 py-2 font-semibold text-blue-600 hover:bg-blue-50 transition"
          >
            Ajukan Peminjaman
          </Link>
          <Link
            href="/cek"
            className="rounded-lg border border-white px-5 py-2 font-semibold text-white hover:bg-white/10 transition"
          >
            Cek Status
          </Link>
        </div>
      </section>

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-800">Ruang Tersedia</h2>
          <Link href="/ruang" className="text-sm text-blue-600 hover:underline">
            Lihat semua →
          </Link>
        </div>
        <RuangList ruangList={ruangList} />
      </section>
    </div>
  );
}
