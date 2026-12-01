import type { PeminjamanPublik } from "@/types/peminjaman";
import EmptyState from "@/components/ui/EmptyState";

type Props = { peminjaman: PeminjamanPublik[] };

export default function JadwalPublikTable({ peminjaman }: Props) {
  if (peminjaman.length === 0)
    return <EmptyState pesan="Belum ada jadwal yang disetujui." />;

  return (
    <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
      <table className="min-w-full divide-y divide-gray-200 text-sm">
        <thead className="bg-gray-50">
          <tr>
            {["No.", "Tanggal", "Waktu", "Keperluan", "Ruang", "Peserta"].map((h) => (
              <th key={h} className="px-4 py-3 text-left font-medium text-gray-500">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {peminjaman.map((p, i) => (
            <tr key={p.id} className="hover:bg-gray-50">
              <td className="px-4 py-3 text-gray-400">{i + 1}</td>
              <td className="px-4 py-3">{p.tanggal}</td>
              <td className="px-4 py-3 whitespace-nowrap">
                {p.mulai.slice(0, 5)} – {p.selesai.slice(0, 5)}
              </td>
              <td className="px-4 py-3">{p.keperluan}</td>
              <td className="px-4 py-3">{(p as PeminjamanPublik & { ruang?: { nama: string } }).ruang?.nama ?? p.ruang_id}</td>
              <td className="px-4 py-3">{p.jumlah_orang}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
