type Props = { pesan: string };

export default function FormError({ pesan }: Props) {
  return <p className="text-xs text-destructive">{pesan}</p>;
}
