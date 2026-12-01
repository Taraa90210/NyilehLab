import type { Ruang } from "@/types/ruang";
import Link from "next/link";

const jenisLabel: Record<string, string> = { lab: "Lab", kelas: "Kelas", aula: "Aula" };
const jenisWarna: Record<string, string> = {
  lab:   "bg-blue-100 text-blue-700",
  kelas: "bg-green-100 text-green-700",
  aula:  "bg-purple-100 text-purple-700",
};

export default function RuangCard({ ruang }: { ruang: Ruang }) {
  return (
    <Link
      href={`/ruang/${ruang.id}`}
      className="group flex flex-col gap-2 rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:border-blue-400 hover:shadow-md"
    >
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-semibold text-gray-900 group-hover:text-blue-600">
          {ruang.nama}
        </h3>
        <span className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-medium ${jenisWarna[ruang.jenis] ?? "bg-gray-100 text-gray-600"}`}>
          {jenisLabel[ruang.jenis] ?? ruang.jenis}
        </span>
      </div>
      <p className="text-sm text-gray-500">📍 {ruang.lokasi}</p>
      <p className="text-sm text-gray-500">👥 Kapasitas: {ruang.kapasitas} orang</p>
    </Link>
  );
}
