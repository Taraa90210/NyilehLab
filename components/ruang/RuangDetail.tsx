import type { Ruang } from "@/types/ruang";
import Link from "next/link";

type Props = { ruang: Ruang };

export default function RuangDetail({ ruang }: Props) {
  const jenisLabel: Record<string, string> = { lab: "Lab", kelas: "Kelas", aula: "Aula" };
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <h1 className="text-2xl font-bold text-gray-900">{ruang.nama}</h1>
      <dl className="mt-4 grid grid-cols-2 gap-4 text-sm">
        <div>
          <dt className="text-gray-500">Jenis</dt>
          <dd className="font-medium capitalize">{jenisLabel[ruang.jenis] ?? ruang.jenis}</dd>
        </div>
        <div>
          <dt className="text-gray-500">Kapasitas</dt>
          <dd className="font-medium">{ruang.kapasitas} orang</dd>
        </div>
        <div className="col-span-2">
          <dt className="text-gray-500">Lokasi</dt>
          <dd className="font-medium">{ruang.lokasi}</dd>
        </div>
      </dl>
      <div className="mt-6">
        <Link
          href={`/pinjam?ruang_id=${ruang.id}`}
          className="inline-block rounded bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
        >
          Ajukan Peminjaman
        </Link>
      </div>
    </div>
  );
}
