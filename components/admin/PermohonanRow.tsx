import type { Peminjaman } from "@/types/peminjaman";
import StatusBadge from "@/components/peminjaman/StatusBadge";
import SetujuiButton from "./SetujuiButton";
import TolakDialog from "./TolakDialog";
import { TableCell, TableRow } from "@/components/ui/table";

type Props = { pem: Peminjaman & { ruang?: { nama: string } } };

export default function PermohonanRow({ pem }: Props) {
  return (
    <TableRow>
      <TableCell className="text-muted-foreground">#{pem.id}</TableCell>
      <TableCell className="font-medium">{pem.peminjam}</TableCell>
      <TableCell>{pem.ruang?.nama ?? pem.ruang_id}</TableCell>
      <TableCell>{pem.tanggal}</TableCell>
      <TableCell className="whitespace-nowrap">
        {pem.mulai.slice(0, 5)} – {pem.selesai.slice(0, 5)}
      </TableCell>
      <TableCell className="max-w-[180px] truncate">{pem.keperluan}</TableCell>
      <TableCell>
        <StatusBadge status={pem.status} />
        {pem.alasan_tolak && (
          <p className="mt-1 text-xs text-muted-foreground">{pem.alasan_tolak}</p>
        )}
      </TableCell>
      <TableCell>
        {pem.status === "menunggu" && (
          <div className="flex flex-col gap-1.5">
            <SetujuiButton id={pem.id} />
            <TolakDialog id={pem.id} />
          </div>
        )}
      </TableCell>
    </TableRow>
  );
}
