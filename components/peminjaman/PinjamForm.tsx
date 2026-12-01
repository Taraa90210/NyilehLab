"use client";

import { useActionState } from "react";
import { ajukanPeminjaman, awalAjukan } from "@/app/actions/ajukanPeminjaman";
import FormField from "@/components/ui/FormField";
import Alert from "@/components/ui/Alert";
import Spinner from "@/components/ui/Spinner";
import type { Ruang } from "@/types/ruang";

type Props = {
  ruangList: Ruang[];
  defaultRuangId?: number;
};

export default function PinjamForm({ ruangList, defaultRuangId }: Props) {
  const [hasil, kirim, loading] = useActionState(ajukanPeminjaman, awalAjukan);

  if (hasil.berhasil) {
    return (
      <Alert variant="success">
        <p className="font-semibold">Permohonan berhasil diajukan!</p>
        <p className="mt-1">{hasil.pesan}</p>
        <p className="mt-2 text-xs">
          Simpan nomor ini dan gunakan di halaman{" "}
          <a href="/cek" className="underline">Cek Status</a>.
        </p>
      </Alert>
    );
  }

  return (
    <form action={kirim} className="space-y-5 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      {hasil.pesan && <Alert variant="error">{hasil.pesan}</Alert>}

      <FormField label="Ruang" htmlFor="ruang_id" error={hasil.galat.ruang_id}>
        <select
          id="ruang_id"
          name="ruang_id"
          defaultValue={hasil.isian.ruang_id ?? defaultRuangId ?? ""}
          required
          className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
        >
          <option value="">— Pilih ruang —</option>
          {ruangList.map((r) => (
            <option key={r.id} value={r.id}>
              {r.nama} (maks {r.kapasitas})
            </option>
          ))}
        </select>
      </FormField>

      <FormField label="Nama Peminjam" htmlFor="peminjam" error={hasil.galat.peminjam}>
        <input
          id="peminjam"
          name="peminjam"
          type="text"
          defaultValue={hasil.isian.peminjam}
          required
          placeholder="3–40 huruf"
          className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
        />
      </FormField>

      <FormField label="Keperluan" htmlFor="keperluan" error={hasil.galat.keperluan}>
        <textarea
          id="keperluan"
          name="keperluan"
          defaultValue={hasil.isian.keperluan}
          required
          rows={3}
          placeholder="5–120 huruf"
          className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
        />
      </FormField>

      <FormField label="Tanggal" htmlFor="tanggal" error={hasil.galat.tanggal}>
        <input
          id="tanggal"
          name="tanggal"
          type="date"
          defaultValue={hasil.isian.tanggal}
          required
          className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
        />
      </FormField>

      <div className="grid grid-cols-2 gap-4">
        <FormField label="Jam Mulai" htmlFor="mulai" error={hasil.galat.mulai}>
          <input
            id="mulai"
            name="mulai"
            type="time"
            defaultValue={hasil.isian.mulai}
            min="07:00"
            max="17:00"
            required
            className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
        </FormField>
        <FormField label="Jam Selesai" htmlFor="selesai" error={hasil.galat.selesai}>
          <input
            id="selesai"
            name="selesai"
            type="time"
            defaultValue={hasil.isian.selesai}
            min="07:00"
            max="17:00"
            required
            className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
        </FormField>
      </div>

      <FormField label="Jumlah Orang" htmlFor="jumlah_orang" error={hasil.galat.jumlah_orang}>
        <input
          id="jumlah_orang"
          name="jumlah_orang"
          type="number"
          min={1}
          defaultValue={hasil.isian.jumlah_orang}
          required
          className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
        />
      </FormField>

      <button
        type="submit"
        disabled={loading}
        className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 py-2.5 font-semibold text-white hover:bg-blue-700 disabled:opacity-60 transition"
      >
        {loading && <Spinner />}
        Ajukan Permohonan
      </button>
    </form>
  );
}
