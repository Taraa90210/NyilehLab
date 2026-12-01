import type { PeminjamanPublik } from "@/types/peminjaman";
import EmptyState from "@/components/ui/EmptyState";

export default function JadwalRuangList({ jadwal }: { jadwal: PeminjamanPublik[] }) {
  if (jadwal.length === 0)
    return <EmptyState pesan="Belum ada jadwal yang disetujui untuk ruang ini." />;

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200 text-sm">
        <thead className="bg-gray-50">
          <tr>
            {["Tanggal", "Mulai", "Selesai", "Keperluan", "Jumlah"].map((h) => (
              <th key={h} className="px-4 py-2 text-left font-medium text-gray-500">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100 bg-white">
          {jadwal.map((j) => (
            <tr key={j.id}>
              <td className="px-4 py-2">{j.tanggal}</td>
              <td className="px-4 py-2">{j.mulai.slice(0, 5)}</td>
              <td className="px-4 py-2">{j.selesai.slice(0, 5)}</td>
              <td className="px-4 py-2">{j.keperluan}</td>
              <td className="px-4 py-2">{j.jumlah_orang}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
