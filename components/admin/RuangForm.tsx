"use client";

import { useActionState } from "react";
import { tambahRuang, type HasilRuang } from "@/app/actions/ruangActions";
import FormField from "@/components/ui/FormField";
import Alert from "@/components/ui/Alert";
import Spinner from "@/components/ui/Spinner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { Ruang } from "@/types/ruang";

type Props = { ruang?: Ruang };

const awal: HasilRuang = { ok: false, pesan: "" };

export default function RuangForm({ ruang }: Props) {
  const [hasil, kirim, loading] = useActionState(tambahRuang, awal);

  if (hasil.ok) {
    return <Alert variant="success">{hasil.pesan}</Alert>;
  }

  return (
    <form action={kirim} className="space-y-4">
      {hasil.pesan && <Alert variant="error">{hasil.pesan}</Alert>}

      <FormField label="Nama Ruang" htmlFor="nama" error={hasil.galat?.nama}>
        <Input
          id="nama"
          name="nama"
          type="text"
          defaultValue={ruang?.nama}
          required
        />
      </FormField>

      <FormField label="Jenis" htmlFor="jenis" error={hasil.galat?.jenis}>
        <Select name="jenis" defaultValue={ruang?.jenis ?? ""} required>
          <SelectTrigger id="jenis">
            <SelectValue placeholder="— Pilih jenis —" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="lab">Lab</SelectItem>
            <SelectItem value="kelas">Kelas</SelectItem>
            <SelectItem value="aula">Aula</SelectItem>
          </SelectContent>
        </Select>
      </FormField>

      <FormField label="Kapasitas" htmlFor="kapasitas" error={hasil.galat?.kapasitas}>
        <Input
          id="kapasitas"
          name="kapasitas"
          type="number"
          min={1}
          defaultValue={ruang?.kapasitas}
          required
        />
      </FormField>

      <FormField label="Lokasi" htmlFor="lokasi" error={hasil.galat?.lokasi}>
        <Input
          id="lokasi"
          name="lokasi"
          type="text"
          defaultValue={ruang?.lokasi}
          required
        />
      </FormField>

      <Button type="submit" disabled={loading}>
        {loading && <Spinner />}
        {ruang ? "Simpan Perubahan" : "Tambah Ruang"}
      </Button>
    </form>
  );
}
