"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";

const pilihan = [
  { value: "", label: "Semua" },
  { value: "lab", label: "Lab" },
  { value: "kelas", label: "Kelas" },
  { value: "aula", label: "Aula" },
];

export default function RuangFilter() {
  const router = useRouter();
  const params = useSearchParams();
  const jenis = params.get("jenis") ?? "";

  function ubahFilter(val: string) {
    const p = new URLSearchParams(params.toString());
    if (val) p.set("jenis", val);
    else p.delete("jenis");
    router.push(`/ruang?${p.toString()}`);
  }

  return (
    <div className="flex flex-wrap gap-2">
      {pilihan.map(({ value, label }) => (
        <Button
          key={value}
          size="sm"
          variant={jenis === value ? "default" : "outline"}
          onClick={() => ubahFilter(value)}
        >
          {label}
        </Button>
      ))}
    </div>
  );
}
