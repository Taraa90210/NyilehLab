import type { Ruang } from "@/types/ruang";
import RuangCard from "./RuangCard";
import EmptyState from "@/components/ui/EmptyState";

export default function RuangList({ ruangList }: { ruangList: Ruang[] }) {
  if (ruangList.length === 0) return <EmptyState pesan="Belum ada ruang aktif." />;
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {ruangList.map((r) => (
        <RuangCard key={r.id} ruang={r} />
      ))}
    </div>
  );
}
