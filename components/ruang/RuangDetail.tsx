import type { Ruang } from "@/types/ruang";
import Link from "next/link";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPinIcon, UsersIcon, BuildingIcon } from "lucide-react";
import { cn } from "@/lib/utils";

const jenisLabel: Record<string, string> = { lab: "Lab", kelas: "Kelas", aula: "Aula" };
const jenisVariant: Record<string, string> = {
  lab: "bg-indigo-100 text-indigo-700 hover:bg-indigo-100",
  kelas: "bg-green-100 text-green-700 hover:bg-green-100",
  aula: "bg-purple-100 text-purple-700 hover:bg-purple-100",
};

type Props = { ruang: Ruang };

export default function RuangDetail({ ruang }: Props) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-start justify-between gap-4 pb-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">{ruang.nama}</h1>
        </div>
        <Badge
          className={cn(
            "text-sm font-medium",
            jenisVariant[ruang.jenis] ?? "bg-muted text-muted-foreground hover:bg-muted"
          )}
        >
          {jenisLabel[ruang.jenis] ?? ruang.jenis}
        </Badge>
      </CardHeader>
      <CardContent className="space-y-4">
        <dl className="grid grid-cols-1 gap-3 sm:grid-cols-3 text-sm">
          <div className="flex items-center gap-2">
            <MapPinIcon className="h-4 w-4 text-muted-foreground shrink-0" />
            <div>
              <dt className="text-xs text-muted-foreground">Lokasi</dt>
              <dd className="font-medium">{ruang.lokasi}</dd>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <UsersIcon className="h-4 w-4 text-muted-foreground shrink-0" />
            <div>
              <dt className="text-xs text-muted-foreground">Kapasitas</dt>
              <dd className="font-medium">{ruang.kapasitas} orang</dd>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <BuildingIcon className="h-4 w-4 text-muted-foreground shrink-0" />
            <div>
              <dt className="text-xs text-muted-foreground">Jenis</dt>
              <dd className="font-medium">{jenisLabel[ruang.jenis] ?? ruang.jenis}</dd>
            </div>
          </div>
        </dl>
        <Button render={<Link href={`/pinjam?ruang_id=${ruang.id}`} />} nativeButton={false}>
          Ajukan Peminjaman
        </Button>
      </CardContent>
    </Card>
  );
}
