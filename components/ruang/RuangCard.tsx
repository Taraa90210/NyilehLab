import type { Ruang } from "@/types/ruang";
import Link from "next/link";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPinIcon, UsersIcon } from "lucide-react";
import { cn } from "@/lib/utils";

const jenisLabel: Record<string, string> = { lab: "Lab", kelas: "Kelas", aula: "Aula" };
const jenisVariant: Record<string, string> = {
  lab: "bg-indigo-100 text-indigo-700 hover:bg-indigo-100",
  kelas: "bg-green-100 text-green-700 hover:bg-green-100",
  aula: "bg-purple-100 text-purple-700 hover:bg-purple-100",
};

export default function RuangCard({ ruang }: { ruang: Ruang }) {
  return (
    <Link href={`/ruang/${ruang.id}`} className="group block">
      <Card className="h-full transition-shadow duration-200 group-hover:shadow-md group-hover:border-primary/40">
        <CardHeader className="flex flex-row items-start justify-between gap-2 pb-2">
          <h3 className="font-semibold leading-snug text-card-foreground group-hover:text-primary">
            {ruang.nama}
          </h3>
          <Badge
            className={cn(
              "shrink-0 text-xs font-medium",
              jenisVariant[ruang.jenis] ?? "bg-muted text-muted-foreground hover:bg-muted"
            )}
          >
            {jenisLabel[ruang.jenis] ?? ruang.jenis}
          </Badge>
        </CardHeader>
        <CardContent className="flex flex-col gap-1.5">
          <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <MapPinIcon className="h-3.5 w-3.5 shrink-0" />
            {ruang.lokasi}
          </p>
          <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <UsersIcon className="h-3.5 w-3.5 shrink-0" />
            Kapasitas {ruang.kapasitas} orang
          </p>
        </CardContent>
      </Card>
    </Link>
  );
}
