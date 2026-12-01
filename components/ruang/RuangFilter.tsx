"use client";

import { useRouter, useSearchParams } from "next/navigation";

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
        <button
          key={value}
          onClick={() => ubahFilter(value)}
          className={`rounded-full border px-4 py-1.5 text-sm font-medium transition ${
            jenis === value
              ? "border-blue-600 bg-blue-600 text-white"
              : "border-gray-300 bg-white text-gray-600 hover:border-blue-400"
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
