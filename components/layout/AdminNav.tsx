import Link from "next/link";

const links = [
  { href: "/admin", label: "Permohonan" },
  { href: "/admin/ruang", label: "Kelola Ruang" },
];

export default function AdminNav() {
  return (
    <nav className="flex items-center gap-4 mt-1">
      {links.map(({ href, label }) => (
        <Link
          key={href}
          href={href}
          className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}
