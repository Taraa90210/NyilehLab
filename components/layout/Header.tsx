import Link from "next/link";
import NavLinks from "./NavLinks";

export default function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-gray-200 bg-white">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <Link href="/" className="text-lg font-bold text-blue-600">
          PinjamLab
        </Link>
        <nav className="flex items-center gap-6">
          <NavLinks />
        </nav>
      </div>
    </header>
  );
}
