"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { NAMA_COOKIE } from "@/lib/session";

export async function keluar(): Promise<never> {
  (await cookies()).delete(NAMA_COOKIE);
  redirect("/login");
}
