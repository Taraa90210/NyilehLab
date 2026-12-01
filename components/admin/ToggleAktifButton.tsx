"use client";

import { useTransition, useState } from "react";
import { toggleAktifRuang } from "@/app/actions/ruangActions";
import Spinner from "@/components/ui/Spinner";
import { Button } from "@/components/ui/button";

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
      <Button
        size="sm"
        variant="outline"
        onClick={klik}
        disabled={pending}
        className={
          aktif
            ? "border-yellow-300 text-yellow-800 hover:bg-yellow-50"
            : "border-green-300 text-green-800 hover:bg-green-50"
        }
      >
        {pending && <Spinner />}
        {aktif ? "Nonaktifkan" : "Aktifkan"}
      </Button>
      {pesan && <p className="mt-1 text-xs text-destructive">{pesan}</p>}
    </div>
  );
}
