import CekStatusForm from "@/components/peminjaman/CekStatusForm";

export const instant = true;

export default function CekPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold text-gray-900">Cek Status Permohonan</h1>
      <p className="text-sm text-gray-500">
        Masukkan nomor permohonan dan nama peminjam yang digunakan saat pengajuan.
      </p>
      <CekStatusForm />
    </div>
  );
}
