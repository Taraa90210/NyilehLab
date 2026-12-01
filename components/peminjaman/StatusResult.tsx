import type { Peminjaman } from "@/types/peminjaman";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import StatusBadge from "./StatusBadge";

type Props = { data: Peminjaman & { ruang?: { nama: string } } };

export default function StatusResult({ data }: Props) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between gap-4 pb-3">
        <h3 className="font-semibold">Permohonan #{data.id}</h3>
        <StatusBadge status={data.status} />
      </CardHeader>
      <CardContent>
        <dl className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
          <div>
            <dt className="text-xs text-muted-foreground">Ruang</dt>
            <dd className="font-medium">{data.ruang?.nama ?? data.ruang_id}</dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Tanggal</dt>
            <dd className="font-medium">{data.tanggal}</dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Waktu</dt>
            <dd className="font-medium">
              {data.mulai.slice(0, 5)} – {data.selesai.slice(0, 5)}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Peserta</dt>
            <dd className="font-medium">{data.jumlah_orang} orang</dd>
          </div>
          <div className="col-span-2">
            <dt className="text-xs text-muted-foreground">Keperluan</dt>
            <dd className="font-medium">{data.keperluan}</dd>
          </div>
          {data.alasan_tolak && (
            <div className="col-span-2">
              <dt className="text-xs text-muted-foreground">Alasan Penolakan</dt>
              <dd className="font-medium text-destructive">{data.alasan_tolak}</dd>
            </div>
          )}
        </dl>
      </CardContent>
    </Card>
  );
}
