import type { Ruang } from "@/types/ruang";
import HapusRuangButton from "./HapusRuangButton";
import ToggleAktifButton from "./ToggleAktifButton";
import EmptyState from "@/components/ui/EmptyState";

type Props = { ruangList: Ruang[] };

export default function RuangTable({ ruangList }: Props) {
  if (ruangList.length === 0) return <EmptyState pesan="Belum ada ruang." />;

  return (
    <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
      <table className="min-w-full text-sm">
        <thead className="bg-gray-50">
          <tr>
            {["Nama", "Jenis", "Kapasitas", "Lokasi", "Status", "Aksi"].map((h) => (
              <th key={h} className="px-4 py-3 text-left font-medium text-gray-500">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {ruangList.map((r) => (
            <tr key={r.id} className="hover:bg-gray-50">
              <td className="px-4 py-3 font-medium">{r.nama}</td>
              <td className="px-4 py-3 capitalize">{r.jenis}</td>
              <td className="px-4 py-3">{r.kapasitas}</td>
              <td className="px-4 py-3">{r.lokasi}</td>
              <td className="px-4 py-3">
                <span
                  className={`inline-block rounded-full px-2 py-0.5 text-xs font-medium ${
                    r.aktif
                      ? "bg-green-100 text-green-700"
                      : "bg-gray-100 text-gray-500"
                  }`}
                >
                  {r.aktif ? "Aktif" : "Nonaktif"}
                </span>
              </td>
              <td className="px-4 py-3">
                <div className="flex flex-col gap-1">
                  <ToggleAktifButton id={r.id} aktif={r.aktif} />
                  <HapusRuangButton id={r.id} />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
