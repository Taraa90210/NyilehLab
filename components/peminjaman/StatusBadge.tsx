import type { StatusPeminjaman } from "@/types/peminjaman";

const styles: Record<StatusPeminjaman, string> = {
  menunggu:  "bg-yellow-100 text-yellow-800",
  disetujui: "bg-green-100 text-green-800",
  ditolak:   "bg-red-100 text-red-800",
};

const label: Record<StatusPeminjaman, string> = {
  menunggu:  "Menunggu",
  disetujui: "Disetujui",
  ditolak:   "Ditolak",
};

type Props = { status: StatusPeminjaman };

export default function StatusBadge({ status }: Props) {
  return (
    <span className={`inline-block rounded-full px-2 py-0.5 text-xs font-semibold capitalize ${styles[status]}`}>
      {label[status]}
    </span>
  );
}
