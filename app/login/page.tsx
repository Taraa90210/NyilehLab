import LoginForm from "@/components/auth/LoginForm";

export const instant = false;

type Props = { searchParams: Promise<{ dari?: string }> };

export default async function LoginPage({ searchParams }: Props) {
  const { dari } = await searchParams;
  return (
    <div className="mx-auto max-w-sm space-y-6 py-16">
      <div className="text-center">
        <h1 className="text-2xl font-bold text-gray-900">Login Admin</h1>
        <p className="mt-1 text-sm text-gray-500">Halaman ini hanya untuk petugas sarana-prasarana.</p>
      </div>
      <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <LoginForm dari={dari} />
      </div>
    </div>
  );
}
