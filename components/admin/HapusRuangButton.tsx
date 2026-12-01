"use client";

import { useTransition, useState } from "react";
import { hapusRuang } from "@/app/actions/ruangActions";
import Spinner from "@/components/ui/Spinner";
import { Button } from "@/components/ui/button";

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
      <Button size="sm" variant="destructive" onClick={klik} disabled={pending}>
        {pending && <Spinner />}
        Hapus
      </Button>
      {pesan && <p className="mt-1 text-xs text-destructive">{pesan}</p>}
    </div>
  );
}
