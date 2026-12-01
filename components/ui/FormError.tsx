type Props = { pesan: string };

export default function FormError({ pesan }: Props) {
  return <p className="text-sm text-red-600">{pesan}</p>;
}
