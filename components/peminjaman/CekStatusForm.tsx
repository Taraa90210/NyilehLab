"use client";

import { useActionState } from "react";
import { cekStatus, type HasilCek } from "@/app/actions/cekStatus";
import StatusResult from "./StatusResult";
import FormField from "@/components/ui/FormField";
import Spinner from "@/components/ui/Spinner";

const awal: HasilCek = { ditemukan: false, data: null, pesan: "" };

export default function CekStatusForm() {
  const [hasil, kirim, loading] = useActionState(cekStatus, awal);

  return (
    <div className="mx-auto max-w-md space-y-6">
      <form action={kirim} className="space-y-4 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-gray-900">Cek Status Permohonan</h2>

        <FormField label="Nomor Permohonan" htmlFor="nomor">
          <input
            id="nomor"
            name="nomor"
            type="number"
            min={1}
            required
            placeholder="Contoh: 3"
            className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
        </FormField>

        <FormField label="Nama Peminjam" htmlFor="peminjam">
          <input
            id="peminjam"
            name="peminjam"
            type="text"
            required
            placeholder="Nama lengkap saat pengajuan"
            className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
        </FormField>

        {hasil.pesan && !hasil.ditemukan && (
          <p className="text-sm text-red-600">{hasil.pesan}</p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 py-2 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
        >
          {loading && <Spinner />}
          Cek Status
        </button>
      </form>

      {hasil.ditemukan && hasil.data && <StatusResult data={hasil.data} />}
    </div>
  );
}
