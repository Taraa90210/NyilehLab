"use client";

import { useRouter, useSearchParams } from "next/navigation";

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
        <button
          key={value}
          onClick={() => ubah(value)}
          className={`rounded-full border px-4 py-1.5 text-sm font-medium transition ${
            aktif === value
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
