"use client";

import { useState, useTransition } from "react";
import { setujuiPeminjaman } from "@/app/actions/setujuiPeminjaman";
import Spinner from "@/components/ui/Spinner";
import { Button } from "@/components/ui/button";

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
      <Button
        size="sm"
        onClick={klik}
        disabled={pending}
        className="bg-green-600 hover:bg-green-700 text-white"
      >
        {pending && <Spinner />}
        Setujui
      </Button>
      {pesan && <p className="mt-1 text-xs text-destructive">{pesan}</p>}
    </div>
  );
}
