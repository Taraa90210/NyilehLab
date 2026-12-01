import type { StatusPeminjaman } from "@/types/peminjaman";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const styles: Record<StatusPeminjaman, string> = {
  menunggu: "border-yellow-300 bg-yellow-50 text-yellow-800 hover:bg-yellow-50",
  disetujui: "border-green-300 bg-green-50 text-green-800 hover:bg-green-50",
  ditolak: "border-red-300 bg-red-50 text-red-700 hover:bg-red-50",
};

const label: Record<StatusPeminjaman, string> = {
  menunggu: "Menunggu",
  disetujui: "Disetujui",
  ditolak: "Ditolak",
};

type Props = { status: StatusPeminjaman };

export default function StatusBadge({ status }: Props) {
  return (
    <Badge variant="outline" className={cn("text-xs font-medium", styles[status])}>
      {label[status]}
    </Badge>
  );
}
