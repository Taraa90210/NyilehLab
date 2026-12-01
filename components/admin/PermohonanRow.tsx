import type { Peminjaman } from "@/types/peminjaman";
import StatusBadge from "@/components/peminjaman/StatusBadge";
import SetujuiButton from "./SetujuiButton";
import TolakDialog from "./TolakDialog";

type Props = { pem: Peminjaman & { ruang?: { nama: string } } };

export default function PermohonanRow({ pem }: Props) {
  return (
    <tr className="border-b border-gray-100 hover:bg-gray-50">
      <td className="px-4 py-3 text-sm text-gray-500">#{pem.id}</td>
      <td className="px-4 py-3 text-sm font-medium">{pem.peminjam}</td>
      <td className="px-4 py-3 text-sm">{pem.ruang?.nama ?? pem.ruang_id}</td>
      <td className="px-4 py-3 text-sm">{pem.tanggal}</td>
      <td className="px-4 py-3 text-sm whitespace-nowrap">
        {pem.mulai.slice(0, 5)} – {pem.selesai.slice(0, 5)}
      </td>
      <td className="px-4 py-3 text-sm">{pem.keperluan}</td>
      <td className="px-4 py-3">
        <StatusBadge status={pem.status} />
        {pem.alasan_tolak && (
          <p className="mt-1 text-xs text-gray-400">{pem.alasan_tolak}</p>
        )}
      </td>
      <td className="px-4 py-3">
        {pem.status === "menunggu" && (
          <div className="flex flex-col gap-1">
            <SetujuiButton id={pem.id} />
            <TolakDialog id={pem.id} />
          </div>
        )}
      </td>
    </tr>
  );
}
