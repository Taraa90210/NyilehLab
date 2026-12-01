import Link from "next/link";

const links = [
  { href: "/", label: "Beranda" },
  { href: "/ruang", label: "Daftar Ruang" },
  { href: "/peminjaman", label: "Jadwal" },
  { href: "/pinjam", label: "Ajukan Pinjam" },
  { href: "/cek", label: "Cek Status" },
];

export default function NavLinks() {
  return (
    <>
      {links.map(({ href, label }) => (
        <Link
          key={href}
          href={href}
          className="text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          {label}
        </Link>
      ))}
    </>
  );
}
