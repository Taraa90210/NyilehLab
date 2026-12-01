import Link from "next/link";

export default function RuangNotFound() {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-20 text-center">
      <h1 className="text-4xl font-bold text-gray-300">404</h1>
      <p className="text-gray-600">Ruang tidak ditemukan atau tidak aktif.</p>
      <Link href="/ruang" className="text-sm text-indigo-600 hover:underline">
        ← Kembali ke Daftar Ruang
      </Link>
    </div>
  );
}
