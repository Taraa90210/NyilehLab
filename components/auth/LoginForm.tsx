"use client";

import { useActionState } from "react";
import { masuk, type HasilLogin } from "@/app/actions/login";
import FormField from "@/components/ui/FormField";
import Spinner from "@/components/ui/Spinner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type Props = { dari?: string };

const awal: HasilLogin = { pesan: "" };

export default function LoginForm({ dari }: Props) {
  const [hasil, kirim, loading] = useActionState(masuk, awal);

  return (
    <form action={kirim} className="space-y-5">
      <input type="hidden" name="dari" value={dari ?? ""} />

      <FormField label="Kata Sandi Admin" htmlFor="sandi" error={hasil.pesan || undefined}>
        <Input
          id="sandi"
          name="sandi"
          type="password"
          required
          autoComplete="current-password"
          placeholder="Masukkan kata sandi"
        />
      </FormField>

      <Button type="submit" disabled={loading} className="w-full">
        {loading && <Spinner />}
        Masuk
      </Button>
    </form>
  );
}
