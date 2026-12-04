import Link from "next/link";
import { UserButton } from "@clerk/nextjs";
import { FaLock } from "react-icons/fa";

export function AdminDenied({ email }: { email: string }) {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-black-2 px-6">
      <div className="max-w-md w-full bg-zinc-950 border border-zinc-800 rounded-2xl p-8 text-center space-y-4">
        <div className="w-12 h-12 rounded-xl bg-red-400/15 text-red-400 flex items-center justify-center mx-auto">
          <FaLock size={20} aria-hidden="true" />
        </div>
        <h1 className="text-xl font-extrabold text-white">Acesso Restrito</h1>
        <p className="text-sm text-zinc-400">
          A conta{" "}
          <span className="text-white font-semibold break-all">
            {email || "atual"}
          </span>{" "}
          não possui permissão de administrador.
        </p>
        <div className="flex items-center justify-center gap-4 pt-3">
          <UserButton />
          <Link
            href="/"
            className="px-5 py-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-xs font-bold text-white transition"
          >
            Voltar ao início
          </Link>
        </div>
      </div>
    </div>
  );
}