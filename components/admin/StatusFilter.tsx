"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";

const pilihan: { value: string; label: string }[] = [
  { value: "", label: "Semua" },
  { value: "menunggu", label: "Menunggu" },
  { value: "disetujui", label: "Disetujui" },
  { value: "ditolak", label: "Ditolak" },
];

export default function StatusFilter() {
  const router = useRouter();
  const params = useSearchParams();
  const aktif = params.get("status") ?? "";

  function ubah(val: string) {
    const p = new URLSearchParams(params.toString());
    if (val) p.set("status", val);
    else p.delete("status");
    router.push(`/admin?${p.toString()}`);
  }

  return (
    <div className="flex flex-wrap gap-2">
      {pilihan.map(({ value, label }) => (
        <Button
          key={value}
          size="sm"
          variant={aktif === value ? "default" : "outline"}
          onClick={() => ubah(value)}
        >
          {label}
        </Button>
      ))}
    </div>
  );
}
