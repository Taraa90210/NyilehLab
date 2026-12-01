import { InboxIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = { pesan?: string; className?: string };

export default function EmptyState({
  pesan = "Belum ada data.",
  className,
}: Props) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-border py-14 text-center text-muted-foreground",
        className
      )}
    >
      <InboxIcon className="h-8 w-8 opacity-40" />
      <p className="text-sm">{pesan}</p>
    </div>
  );
}
