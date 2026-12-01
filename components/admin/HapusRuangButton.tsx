"use client";

import { useTransition, useState } from "react";
import { hapusRuang } from "@/app/actions/ruangActions";
import Spinner from "@/components/ui/Spinner";

export default function HapusRuangButton({ id }: { id: number }) {
  const [pending, startTransition] = useTransition();
  const [pesan, setPesan] = useState("");

  function klik() {
    if (!confirm("Yakin hapus ruang ini? Jika pernah dipinjam, akan gagal.")) return;
    startTransition(async () => {
      const hasil = await hapusRuang(id);
      if (!hasil.ok) setPesan(hasil.pesan);
    });
  }

  return (
    <div>
      <button
        onClick={klik}
        disabled={pending}
        className="flex items-center gap-1 rounded bg-red-100 px-3 py-1.5 text-xs font-medium text-red-700 hover:bg-red-200 disabled:opacity-60"
      >
        {pending && <Spinner />}
        Hapus
      </button>
      {pesan && <p className="mt-1 text-xs text-red-600">{pesan}</p>}
    </div>
  );
}
