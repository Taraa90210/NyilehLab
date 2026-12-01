"use client";

import { useActionState } from "react";
import { masuk, type HasilLogin } from "@/app/actions/login";
import FormField from "@/components/ui/FormField";
import Spinner from "@/components/ui/Spinner";

type Props = { dari?: string };

const awal: HasilLogin = { pesan: "" };

export default function LoginForm({ dari }: Props) {
  const [hasil, kirim, loading] = useActionState(masuk, awal);

  return (
    <form action={kirim} className="space-y-5">
      <input type="hidden" name="dari" value={dari ?? ""} />

      <FormField label="Kata Sandi Admin" htmlFor="sandi" error={hasil.pesan || undefined}>
        <input
          id="sandi"
          name="sandi"
          type="password"
          required
          autoComplete="current-password"
          placeholder="Masukkan kata sandi"
          className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
        />
      </FormField>

      <button
        type="submit"
        disabled={loading}
        className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 py-2.5 font-semibold text-white hover:bg-blue-700 disabled:opacity-60 transition"
      >
        {loading && <Spinner />}
        Masuk
      </button>
    </form>
  );
}
