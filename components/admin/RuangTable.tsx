import type { Ruang } from "@/types/ruang";
import HapusRuangButton from "./HapusRuangButton";
import ToggleAktifButton from "./ToggleAktifButton";
import EmptyState from "@/components/ui/EmptyState";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

type Props = { ruangList: Ruang[] };

export default function RuangTable({ ruangList }: Props) {
  if (ruangList.length === 0) return <EmptyState pesan="Belum ada ruang." />;

  return (
    <div className="rounded-xl border overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow>
            {["Nama", "Jenis", "Kapasitas", "Lokasi", "Status", "Aksi"].map((h) => (
              <TableHead key={h}>{h}</TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {ruangList.map((r) => (
            <TableRow key={r.id}>
              <TableCell className="font-medium">{r.nama}</TableCell>
              <TableCell className="capitalize">{r.jenis}</TableCell>
              <TableCell>{r.kapasitas}</TableCell>
              <TableCell>{r.lokasi}</TableCell>
              <TableCell>
                <Badge
                  variant="outline"
                  className={
                    r.aktif
                      ? "border-green-300 bg-green-50 text-green-700"
                      : "border-muted text-muted-foreground"
                  }
                >
                  {r.aktif ? "Aktif" : "Nonaktif"}
                </Badge>
              </TableCell>
              <TableCell>
                <div className="flex flex-col gap-1.5">
                  <ToggleAktifButton id={r.id} aktif={r.aktif} />
                  <HapusRuangButton id={r.id} />
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
