import { Suspense } from "react";
import { SignInButton, SignOutButton, UserButton } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";
import { FaSignOutAlt } from "react-icons/fa";
import AdminHeader from "./AdminHeader";

async function ClerkHeaderControls() {
  const { userId } = await auth();

  if (!userId) {
    return (
      <SignInButton mode="redirect">
        <button
          type="button"
          className="px-4 py-1.5 rounded-lg bg-main hover:bg-main-2 text-black text-xs font-bold uppercase tracking-wider transition cursor-pointer"
        >
          Entrar
        </button>
      </SignInButton>
    );
  }

  return (
    <div className="flex items-center gap-3 pl-3 border-l border-zinc-800">
      <UserButton
        showName
        appearance={{
          elements: {
            userButtonOuterIdentifier: {
              color: "#ffffff",
              fontSize: "0.75rem",
              fontWeight: 600,
            },
          },
        }}
      />
      <SignOutButton redirectUrl="/inicio">
        <button
          type="button"
          title="Sair da conta"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-pioneiro/20 border border-zinc-800 hover:border-pioneiro/40 text-xs font-semibold text-zinc-300 hover:text-pioneiro transition cursor-pointer"
        >
          <FaSignOutAlt size={12} />
          <span className="hidden md:inline">Sair</span>
        </button>
      </SignOutButton>
    </div>
  );
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen w-full flex flex-col bg-black-2 text-white">
      <AdminHeader
        clerkControls={
          <Suspense
            fallback={
              <div className="h-8 w-8 rounded-full bg-zinc-800 animate-pulse" />
            }
          >
            <ClerkHeaderControls />
          </Suspense>
        }
      />

      {/* Conteúdo das rotas dentro de /admin */}
      <div className="flex-1 flex flex-col">{children}</div>
    </div>
  );
}