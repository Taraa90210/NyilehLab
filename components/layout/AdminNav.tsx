import Link from "next/link";

const links = [
  { href: "/admin", label: "Permohonan" },
  { href: "/admin/ruang", label: "Kelola Ruang" },
];

export default function AdminNav() {
  return (
    <nav className="flex items-center gap-4">
      {links.map(({ href, label }) => (
        <Link
          key={href}
          href={href}
          className="text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors"
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}
