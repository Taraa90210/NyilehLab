"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const links = [
  { href: "/", label: "Beranda" },
  { href: "/ruang", label: "Daftar Ruang" },
  { href: "/peminjaman", label: "Jadwal" },
  { href: "/pinjam", label: "Ajukan Pinjam" },
  { href: "/cek", label: "Cek Status" },
  { href: "/admin", label: "Admin" },
];

export default function NavLinks() {
  const pathname = usePathname();

  return (
    <>
      {links.map(({ href, label }) => {
        const aktif = href === "/" ? pathname === "/" : pathname.startsWith(href);
        return (
          <Link
            key={href}
            href={href}
            className={cn(
              "text-sm transition-colors",
              aktif
                ? "font-semibold text-foreground"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            {label}
          </Link>
        );
      })}
    </>
  );
}
