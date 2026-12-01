import { pastikanAdmin } from "@/lib/session";
import AdminNav from "@/components/layout/AdminNav";
import LogoutButton from "@/components/layout/LogoutButton";
import { Suspense } from "react";

export const instant = false;

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  await pastikanAdmin();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-gray-200 pb-4">
        <div>
          <span className="text-xs font-medium uppercase tracking-widest text-gray-400">
            Panel Admin
          </span>
          <Suspense>
            <AdminNav />
          </Suspense>
        </div>
        <LogoutButton />
      </div>
      {children}
    </div>
  );
}
