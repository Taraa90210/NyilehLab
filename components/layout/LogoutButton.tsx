"use client";

import { keluar } from "@/app/actions/logout";
import { Button } from "@/components/ui/button";

export default function LogoutButton() {
  return (
    <form action={keluar}>
      <Button type="submit" variant="destructive" size="sm">
        Keluar
      </Button>
    </form>
  );
}
