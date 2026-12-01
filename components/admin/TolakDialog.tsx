"use client";

import { useState, useTransition } from "react";
import { tolakPeminjaman } from "@/app/actions/tolakPeminjaman";
import Spinner from "@/components/ui/Spinner";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

export default function TolakDialog({ id }: { id: number }) {
  const [buka, setBuka] = useState(false);
  const [alasan, setAlasan] = useState("");
  const [pesan, setPesan] = useState("");
  const [pending, startTransition] = useTransition();

  function kirim() {
    startTransition(async () => {
      const hasil = await tolakPeminjaman(id, alasan);
      if (!hasil.ok) {
        setPesan(hasil.pesan);
      } else {
        setBuka(false);
        setAlasan("");
        setPesan("");
      }
    });
  }

  return (
    <Dialog open={buka} onOpenChange={setBuka}>
      <DialogTrigger render={<Button size="sm" variant="destructive" />}>
        Tolak
      </DialogTrigger>
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>Tolak Permohonan #{id}</DialogTitle>
        </DialogHeader>
        <div className="space-y-2">
          <Label htmlFor={`alasan-${id}`}>Alasan penolakan (min 5 huruf)</Label>
          <Textarea
            id={`alasan-${id}`}
            value={alasan}
            onChange={(e) => setAlasan(e.target.value)}
            rows={3}
            placeholder="Contoh: Ruang dipakai kegiatan sekolah"
          />
          {pesan && <p className="text-xs text-destructive">{pesan}</p>}
        </div>
        <DialogFooter className="gap-2">
          <Button variant="outline" onClick={() => setBuka(false)}>
            Batal
          </Button>
          <Button variant="destructive" onClick={kirim} disabled={pending}>
            {pending && <Spinner />}
            Konfirmasi Tolak
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
