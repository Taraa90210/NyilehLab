import LoginForm from "@/components/auth/LoginForm";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

export const instant = false;

type Props = { searchParams: Promise<{ dari?: string }> };

export default async function LoginPage({ searchParams }: Props) {
  const { dari } = await searchParams;
  return (
    <div className="mx-auto max-w-sm space-y-6 py-16">
      <div className="text-center">
        <h1 className="text-2xl font-bold tracking-tight">Login Admin</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Halaman ini hanya untuk petugas sarana-prasarana.
        </p>
      </div>
      <Card>
        <CardHeader className="pb-2">
          <p className="text-sm text-muted-foreground">Masukkan kata sandi untuk melanjutkan.</p>
        </CardHeader>
        <CardContent>
          <LoginForm dari={dari} />
        </CardContent>
      </Card>
    </div>
  );
}
