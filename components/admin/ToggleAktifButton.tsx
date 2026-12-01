"use client";

import { useTransition, useState } from "react";
import { toggleAktifRuang } from "@/app/actions/ruangActions";
import Spinner from "@/components/ui/Spinner";

export default function ToggleAktifButton({ id, aktif }: { id: number; aktif: boolean }) {
  const [pending, startTransition] = useTransition();
  const [pesan, setPesan] = useState("");

  function klik() {
    startTransition(async () => {
      const hasil = await toggleAktifRuang(id, aktif);
      if (!hasil.ok) setPesan(hasil.pesan);
    });
  }

  return (
    <div>
      <button
        onClick={klik}
        disabled={pending}
        className={`flex items-center gap-1 rounded px-3 py-1.5 text-xs font-medium transition disabled:opacity-60 ${
          aktif
            ? "bg-yellow-100 text-yellow-800 hover:bg-yellow-200"
            : "bg-green-100 text-green-800 hover:bg-green-200"
        }`}
      >
        {pending && <Spinner />}
        {aktif ? "Nonaktifkan" : "Aktifkan"}
      </button>
      {pesan && <p className="mt-1 text-xs text-red-600">{pesan}</p>}
    </div>
  );
}
