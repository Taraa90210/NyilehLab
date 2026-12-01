"use client";

import { keluar } from "@/app/actions/logout";

export default function LogoutButton() {
  return (
    <form action={keluar}>
      <button
        type="submit"
        className="rounded bg-red-500 px-3 py-1.5 text-sm font-medium text-white hover:bg-red-600 transition-colors"
      >
        Keluar
      </button>
    </form>
  );
}
