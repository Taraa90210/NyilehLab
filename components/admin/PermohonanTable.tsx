import type { Peminjaman } from "@/types/peminjaman";
import PermohonanRow from "./PermohonanRow";
import EmptyState from "@/components/ui/EmptyState";

type Props = { peminjaman: (Peminjaman & { ruang?: { nama: string } })[] };

export default function PermohonanTable({ peminjaman }: Props) {
  if (peminjaman.length === 0)
    return <EmptyState pesan="Tidak ada permohonan." />;

  return (
    <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
      <table className="min-w-full text-sm">
        <thead className="bg-gray-50">
          <tr>
            {["No.", "Peminjam", "Ruang", "Tanggal", "Waktu", "Keperluan", "Status", "Aksi"].map((h) => (
              <th key={h} className="px-4 py-3 text-left font-medium text-gray-500">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {peminjaman.map((p) => (
            <PermohonanRow key={p.id} pem={p} />
          ))}
        </tbody>
      </table>
    </div>
  );
}
