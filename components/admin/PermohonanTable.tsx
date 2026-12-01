import type { Peminjaman } from "@/types/peminjaman";
import PermohonanRow from "./PermohonanRow";
import EmptyState from "@/components/ui/EmptyState";
import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

type Props = { peminjaman: (Peminjaman & { ruang?: { nama: string } })[] };

export default function PermohonanTable({ peminjaman }: Props) {
  if (peminjaman.length === 0)
    return <EmptyState pesan="Tidak ada permohonan." />;

  return (
    <div className="rounded-xl border overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow>
            {["No.", "Peminjam", "Ruang", "Tanggal", "Waktu", "Keperluan", "Status", "Aksi"].map(
              (h) => (
                <TableHead key={h}>{h}</TableHead>
              )
            )}
          </TableRow>
        </TableHeader>
        <TableBody>
          {peminjaman.map((p) => (
            <PermohonanRow key={p.id} pem={p} />
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
