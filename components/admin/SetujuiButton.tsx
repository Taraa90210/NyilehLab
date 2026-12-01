"use client";

import { useState, useTransition } from "react";
import { setujuiPeminjaman } from "@/app/actions/setujuiPeminjaman";
import Spinner from "@/components/ui/Spinner";

export default function SetujuiButton({ id }: { id: number }) {
  const [pending, startTransition] = useTransition();
  const [pesan, setPesan] = useState("");

  function klik() {
    startTransition(async () => {
      const hasil = await setujuiPeminjaman(id);
      if (!hasil.ok) setPesan(hasil.pesan);
    });
  }

  return (
    <div>
      <button
        onClick={klik}
        disabled={pending}
        className="flex items-center gap-1 rounded bg-green-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-green-700 disabled:opacity-60"
      >
        {pending && <Spinner />}
        Setujui
      </button>
      {pesan && <p className="mt-1 text-xs text-red-600">{pesan}</p>}
    </div>
  );
}
