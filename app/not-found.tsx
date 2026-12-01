import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-20 text-center">
      <span className="text-6xl font-bold tracking-tighter text-muted-foreground/30">404</span>
      <p className="text-lg font-medium">Halaman tidak ditemukan.</p>
      <p className="text-sm text-muted-foreground">
        Halaman yang Anda cari tidak ada atau sudah dipindahkan.
      </p>
      <Button variant="outline" render={<Link href="/" />} nativeButton={false} className="mt-2">
        Kembali ke Beranda
      </Button>
    </div>
  );
}
