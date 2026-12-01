import Link from "next/link";
import NavLinks from "./NavLinks";
import { Separator } from "@/components/ui/separator";
import { Suspense } from "react";

export default function Header() {
  return (
    <header className="sticky top-0 z-10 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <Link href="/" className="text-lg font-bold tracking-tight text-primary">
          PinjamLab
        </Link>
        <nav className="flex items-center gap-6">
          <Suspense>
            <NavLinks />
          </Suspense>
        </nav>
      </div>
      <Separator />
    </header>
  );
}
