import { supabasePublik } from "@/lib/supabase/publik";
import RuangList from "@/components/ruang/RuangList";
import Link from "next/link";
import type { Ruang } from "@/types/ruang";
import { cacheTag } from "next/cache";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export const instant = true;

async function getRuangList(): Promise<Ruang[]> {
  "use cache";
  cacheTag("ruang");
  const { data, error } = await supabasePublik
    .from("ruang")
    .select("*")
    .eq("aktif", true)
    .order("nama");
  return error ? [] : (data as Ruang[]);
}

export default async function BerandaPage() {
  const ruangList = await getRuangList();

  return (
    <div className="space-y-10">
      <section className="rounded-2xl bg-primary px-8 py-14 text-primary-foreground">
        <p className="mb-2 text-sm font-medium tracking-widest uppercase opacity-80">
          Sistem Peminjaman Sekolah
        </p>
        <h1 className="text-4xl font-bold tracking-tight">PinjamLab</h1>
        <p className="mt-3 max-w-lg text-base opacity-90">
          Lihat ketersediaan ruang dan laboratorium, ajukan permohonan, dan pantau status —
          tanpa perlu datang ke kantor.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Button
            size="lg"
            nativeButton={false}
            render={<Link href="/pinjam" />}
            className="bg-white text-primary hover:bg-white/90"
          >
            Ajukan Peminjaman
          </Button>
          <Button
            size="lg"
            variant="outline"
            nativeButton={false}
            render={<Link href="/cek" />}
            className="border-white/50 bg-transparent text-white hover:bg-white/10"
          >
            Cek Status
          </Button>
        </div>
      </section>

      <section>
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-xl font-semibold tracking-tight">Ruang Tersedia</h2>
          <Link href="/ruang" className="text-sm text-primary hover:underline underline-offset-4">
            Lihat semua →
          </Link>
        </div>
        <Separator className="mb-5" />
        <RuangList ruangList={ruangList} />
      </section>
    </div>
  );
}
