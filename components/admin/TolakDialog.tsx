"use client";

import { useState, useTransition } from "react";
import { tolakPeminjaman } from "@/app/actions/tolakPeminjaman";
import Spinner from "@/components/ui/Spinner";

export default function TolakDialog({ id }: { id: number }) {
  const [buka, setBuka] = useState(false);
  const [alasan, setAlasan] = useState("");
  const [pesan, setPesan] = useState("");
  const [pending, startTransition] = useTransition();

  function kirim() {
    startTransition(async () => {
      const hasil = await tolakPeminjaman(id, alasan);
      if (!hasil.ok) setPesan(hasil.pesan);
      else setBuka(false);
    });
  }

  if (!buka) {
    return (
      <button
        onClick={() => setBuka(true)}
        className="rounded bg-red-100 px-3 py-1.5 text-xs font-medium text-red-700 hover:bg-red-200"
      >
        Tolak
      </button>
    );
  }

  return (
    <div className="mt-2 space-y-2 rounded-lg border border-red-200 bg-red-50 p-3">
      <p className="text-xs font-medium text-red-700">Alasan penolakan (min 5 huruf):</p>
      <textarea
        value={alasan}
        onChange={(e) => setAlasan(e.target.value)}
        rows={2}
        className="w-full rounded border border-red-300 px-2 py-1 text-xs focus:outline-none"
        placeholder="Contoh: Ruang dipakai kegiatan sekolah"
      />
      {pesan && <p className="text-xs text-red-600">{pesan}</p>}
      <div className="flex gap-2">
        <button
          onClick={kirim}
          disabled={pending}
          className="flex items-center gap-1 rounded bg-red-600 px-3 py-1 text-xs text-white hover:bg-red-700 disabled:opacity-60"
        >
          {pending && <Spinner />}
          Konfirmasi Tolak
        </button>
        <button
          onClick={() => { setBuka(false); setAlasan(""); setPesan(""); }}
          className="rounded px-3 py-1 text-xs text-gray-600 hover:bg-gray-100"
        >
          Batal
        </button>
      </div>
    </div>
  );
}
