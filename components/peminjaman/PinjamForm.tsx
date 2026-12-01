"use client";

import { useActionState } from "react";
import { ajukanPeminjaman, awalAjukan } from "@/app/actions/ajukanPeminjaman";
import FormField from "@/components/ui/FormField";
import Alert from "@/components/ui/Alert";
import Spinner from "@/components/ui/Spinner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { Ruang } from "@/types/ruang";

type Props = {
  ruangList: Ruang[];
  defaultRuangId?: number;
};

export default function PinjamForm({ ruangList, defaultRuangId }: Props) {
  const [hasil, kirim, loading] = useActionState(ajukanPeminjaman, awalAjukan);

  if (hasil?.berhasil) {
    return (
      <Alert variant="success">
        <p className="font-semibold">Permohonan berhasil diajukan!</p>
        <p className="mt-1">{hasil.pesan}</p>
        <p className="mt-2 text-xs">
          Simpan nomor ini dan gunakan di halaman{" "}
          <a href="/cek" className="underline underline-offset-2">
            Cek Status
          </a>
          .
        </p>
      </Alert>
    );
  }

  const isian = hasil?.isian ?? {};
  const galat = hasil?.galat ?? {};
  const defaultRuang = isian.ruang_id ?? (defaultRuangId ? String(defaultRuangId) : undefined);

  return (
    <form action={kirim} className="space-y-5 rounded-xl border bg-card p-6 shadow-sm">
      {hasil?.pesan && <Alert variant="error">{hasil.pesan}</Alert>}

      <FormField label="Ruang" htmlFor="ruang_id" error={galat.ruang_id}>
        <Select name="ruang_id" defaultValue={defaultRuang} required>
          <SelectTrigger id="ruang_id">
            <SelectValue placeholder="— Pilih ruang —" />
          </SelectTrigger>
          <SelectContent>
            {ruangList.map((r) => (
              <SelectItem key={r.id} value={String(r.id)}>
                {r.nama} (maks {r.kapasitas})
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </FormField>

      <FormField label="Nama Peminjam" htmlFor="peminjam" error={galat.peminjam}>
        <Input
          id="peminjam"
          name="peminjam"
          type="text"
          defaultValue={isian.peminjam}
          required
          placeholder="3–40 huruf"
        />
      </FormField>

      <FormField label="Keperluan" htmlFor="keperluan" error={galat.keperluan}>
        <Textarea
          id="keperluan"
          name="keperluan"
          defaultValue={isian.keperluan}
          required
          rows={3}
          placeholder="5–120 huruf"
        />
      </FormField>

      <FormField label="Tanggal" htmlFor="tanggal" error={galat.tanggal}>
        <Input
          id="tanggal"
          name="tanggal"
          type="date"
          defaultValue={isian.tanggal}
          required
        />
      </FormField>

      <div className="grid grid-cols-2 gap-4">
        <FormField label="Jam Mulai" htmlFor="mulai" error={galat.mulai}>
          <Input
            id="mulai"
            name="mulai"
            type="time"
            defaultValue={isian.mulai}
            min="07:00"
            max="17:00"
            required
          />
        </FormField>
        <FormField label="Jam Selesai" htmlFor="selesai" error={galat.selesai}>
          <Input
            id="selesai"
            name="selesai"
            type="time"
            defaultValue={isian.selesai}
            min="07:00"
            max="17:00"
            required
          />
        </FormField>
      </div>

      <FormField label="Jumlah Orang" htmlFor="jumlah_orang" error={galat.jumlah_orang}>
        <Input
          id="jumlah_orang"
          name="jumlah_orang"
          type="number"
          min={1}
          defaultValue={isian.jumlah_orang}
          required
        />
      </FormField>

      <Button type="submit" disabled={loading} className="w-full">
        {loading && <Spinner />}
        Ajukan Permohonan
      </Button>
    </form>
  );
}
