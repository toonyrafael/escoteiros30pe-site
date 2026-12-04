import { Suspense } from "react";
import { AdminLoader } from "@/components/adminLoader";

export default function AdminPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen w-full flex items-center justify-center bg-black-2 text-sm text-zinc-400">
          Carregando painel administrativo...
        </div>
      }
    >
      <AdminLoader />
    </Suspense>
  );
}