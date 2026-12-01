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

export default function JadwalRuangList({ jadwal }: { jadwal: PeminjamanPublik[] }) {
  if (jadwal.length === 0)
    return <EmptyState pesan="Belum ada jadwal yang disetujui untuk ruang ini." />;

  return (
    <div className="rounded-xl border overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Tanggal</TableHead>
            <TableHead>Waktu</TableHead>
            <TableHead>Keperluan</TableHead>
            <TableHead className="text-right">Peserta</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {jadwal.map((j) => (
            <TableRow key={j.id}>
              <TableCell>{j.tanggal}</TableCell>
              <TableCell className="whitespace-nowrap">
                {j.mulai.slice(0, 5)} – {j.selesai.slice(0, 5)}
              </TableCell>
              <TableCell>{j.keperluan}</TableCell>
              <TableCell className="text-right">{j.jumlah_orang}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
