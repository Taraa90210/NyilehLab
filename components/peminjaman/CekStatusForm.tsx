"use client";

import { useActionState } from "react";
import { cekStatus, type HasilCek } from "@/app/actions/cekStatus";
import StatusResult from "./StatusResult";
import FormField from "@/components/ui/FormField";
import Spinner from "@/components/ui/Spinner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

const awal: HasilCek = { ditemukan: false, data: null, pesan: "" };

export default function CekStatusForm() {
  const [hasil, kirim, loading] = useActionState(cekStatus, awal);

  return (
    <div className="mx-auto max-w-md space-y-6">
      <Card>
        <CardHeader className="pb-4">
          <h2 className="text-lg font-semibold">Cek Status Permohonan</h2>
        </CardHeader>
        <CardContent>
          <form action={kirim} className="space-y-4">
            <FormField label="Nomor Permohonan" htmlFor="nomor">
              <Input
                id="nomor"
                name="nomor"
                type="number"
                min={1}
                required
                placeholder="Contoh: 3"
              />
            </FormField>

            <FormField label="Nama Peminjam" htmlFor="peminjam">
              <Input
                id="peminjam"
                name="peminjam"
                type="text"
                required
                placeholder="Nama lengkap saat pengajuan"
              />
            </FormField>

            {hasil.pesan && !hasil.ditemukan && (
              <p className="text-sm text-destructive">{hasil.pesan}</p>
            )}

            <Button type="submit" disabled={loading} className="w-full">
              {loading && <Spinner />}
              Cek Status
            </Button>
          </form>
        </CardContent>
      </Card>

      {hasil.ditemukan && hasil.data && <StatusResult data={hasil.data} />}
    </div>
  );
}
