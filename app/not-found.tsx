import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-20 text-center">
      <h1 className="text-5xl font-bold text-gray-300">404</h1>
      <p className="text-lg text-gray-600">Halaman tidak ditemukan.</p>
      <Link href="/" className="rounded bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700">
        Kembali ke Beranda
      </Link>
    </div>
  );
}
