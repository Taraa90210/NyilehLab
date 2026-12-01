import type { PeminjamanPublik } from "@/types/peminjaman";
import EmptyState from "@/components/ui/EmptyState";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

type WithRuang = PeminjamanPublik & { ruang?: { nama: string } };
type Props = { peminjaman: WithRuang[] };

export default function JadwalPublikTable({ peminjaman }: Props) {
  if (peminjaman.length === 0)
    return <EmptyState pesan="Belum ada jadwal yang disetujui." />;

  return (
    <div className="rounded-xl border overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-10 text-right">#</TableHead>
            <TableHead>Tanggal</TableHead>
            <TableHead>Waktu</TableHead>
            <TableHead>Keperluan</TableHead>
            <TableHead>Ruang</TableHead>
            <TableHead className="text-right">Peserta</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {peminjaman.map((p, i) => (
            <TableRow key={p.id}>
              <TableCell className="text-right text-muted-foreground">{i + 1}</TableCell>
              <TableCell>{p.tanggal}</TableCell>
              <TableCell className="whitespace-nowrap">
                {p.mulai.slice(0, 5)} – {p.selesai.slice(0, 5)}
              </TableCell>
              <TableCell>{p.keperluan}</TableCell>
              <TableCell>{p.ruang?.nama ?? p.ruang_id}</TableCell>
              <TableCell className="text-right">{p.jumlah_orang}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
