"use client";

import { useActionState } from "react";
import { tambahRuang, type HasilRuang } from "@/app/actions/ruangActions";
import FormField from "@/components/ui/FormField";
import Alert from "@/components/ui/Alert";
import Spinner from "@/components/ui/Spinner";
import type { Ruang } from "@/types/ruang";

type Props = { ruang?: Ruang; onSelesai?: () => void };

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
        <input
          id="nama"
          name="nama"
          type="text"
          defaultValue={ruang?.nama}
          required
          className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
        />
      </FormField>

      <FormField label="Jenis" htmlFor="jenis" error={hasil.galat?.jenis}>
        <select
          id="jenis"
          name="jenis"
          defaultValue={ruang?.jenis ?? ""}
          required
          className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
        >
          <option value="">— Pilih jenis —</option>
          <option value="lab">Lab</option>
          <option value="kelas">Kelas</option>
          <option value="aula">Aula</option>
        </select>
      </FormField>

      <FormField label="Kapasitas" htmlFor="kapasitas" error={hasil.galat?.kapasitas}>
        <input
          id="kapasitas"
          name="kapasitas"
          type="number"
          min={1}
          defaultValue={ruang?.kapasitas}
          required
          className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
        />
      </FormField>

      <FormField label="Lokasi" htmlFor="lokasi" error={hasil.galat?.lokasi}>
        <input
          id="lokasi"
          name="lokasi"
          type="text"
          defaultValue={ruang?.lokasi}
          required
          className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
        />
      </FormField>

      <button
        type="submit"
        disabled={loading}
        className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
      >
        {loading && <Spinner />}
        {ruang ? "Simpan Perubahan" : "Tambah Ruang"}
      </button>
    </form>
  );
}
