import type { Peminjaman } from "@/types/peminjaman";
import StatusBadge from "./StatusBadge";

export default function StatusResult({ data }: { data: Peminjaman & { ruang?: { nama: string } } }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-gray-900">Permohonan #{data.id}</h3>
        <StatusBadge status={data.status} />
      </div>
      <dl className="grid grid-cols-2 gap-3 text-sm">
        <div>
          <dt className="text-gray-500">Ruang</dt>
          <dd className="font-medium">{data.ruang?.nama ?? data.ruang_id}</dd>
        </div>
        <div>
          <dt className="text-gray-500">Tanggal</dt>
          <dd className="font-medium">{data.tanggal}</dd>
        </div>
        <div>
          <dt className="text-gray-500">Waktu</dt>
          <dd className="font-medium">{data.mulai.slice(0, 5)} – {data.selesai.slice(0, 5)}</dd>
        </div>
        <div>
          <dt className="text-gray-500">Peserta</dt>
          <dd className="font-medium">{data.jumlah_orang} orang</dd>
        </div>
        <div className="col-span-2">
          <dt className="text-gray-500">Keperluan</dt>
          <dd className="font-medium">{data.keperluan}</dd>
        </div>
        {data.alasan_tolak && (
          <div className="col-span-2">
            <dt className="text-gray-500">Alasan Penolakan</dt>
            <dd className="font-medium text-red-600">{data.alasan_tolak}</dd>
          </div>
        )}
      </dl>
    </div>
  );
}
