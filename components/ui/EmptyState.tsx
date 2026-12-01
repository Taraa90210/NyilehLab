type Props = { pesan?: string };

export default function EmptyState({ pesan = "Belum ada data." }: Props) {
  return (
    <div className="rounded-lg border border-dashed border-gray-300 py-12 text-center text-gray-500">
      {pesan}
    </div>
  );
}
