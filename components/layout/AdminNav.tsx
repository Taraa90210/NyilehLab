"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const links = [
  { href: "/admin", label: "Permohonan" },
  { href: "/admin/ruang", label: "Kelola Ruang" },
];

export default function AdminNav() {
  const pathname = usePathname();

  return (
    <nav className="flex items-center gap-4 mt-1">
      {links.map(({ href, label }) => {
        const aktif = pathname === href;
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
    </nav>
  );
}
