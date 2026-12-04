"use client";

import Image from "next/image";
import Link from "next/link";
import { UserButton } from "@clerk/nextjs";
import type { IconType } from "react-icons";
import { FaCalendarAlt, FaCog, FaEdit, FaExternalLinkAlt, FaKey, FaUsersCog } from "react-icons/fa";
import { AdminNavButton } from "@/components/adminNavButton";

export type AdminTab = "config" | "content" | "activities" | "admins" | "env";

const tabs: { id: AdminTab; label: string; Icon: IconType }[] = [
  { id: "config", label: "Configurações do Site", Icon: FaCog },
  { id: "content", label: "Textos das Páginas", Icon: FaEdit },
  { id: "activities", label: "Atividades", Icon: FaCalendarAlt },
  { id: "admins", label: "Administradores", Icon: FaUsersCog },
  { id: "env", label: "Credenciais & ENV", Icon: FaKey },
];

interface AdminSidebarProps {
  activeTab: AdminTab;
  onTabChange: (tab: AdminTab) => void;
  userName: string;
  userEmail: string;
}

export function AdminSidebar({
  activeTab,
  onTabChange,
  userName,
  userEmail,
}: AdminSidebarProps) {
  return (
    <aside className="w-full lg:w-72 bg-zinc-950 border-b lg:border-b-0 lg:border-r border-zinc-800 p-6 flex flex-col justify-between gap-8">
      <div className="space-y-8">
        <div className="flex items-center gap-3 pb-6 border-b border-zinc-800">
          <Image
            src="/logo.png"
            alt="Logo 30º GEMAPE"
            width={44}
            height={44}
            className="w-auto h-11"
          />
          <div>
            <span className="text-[11px] font-bold uppercase tracking-widest text-main">
              Portal Admin
            </span>
            <h1 className="text-sm font-extrabold text-white">30º GEMAPE</h1>
          </div>
        </div>

        <nav aria-label="Seções do portal" className="flex flex-col gap-2">
          {tabs.map(({ id, label, Icon }) => (
            <AdminNavButton
              key={id}
              active={activeTab === id}
              label={label}
              Icon={Icon}
              onClick={() => onTabChange(id)}
            />
          ))}
        </nav>
      </div>

      <div className="space-y-4 pt-6 border-t border-zinc-800">
        <div className="flex items-center gap-3 bg-zinc-900/90 border border-zinc-800 rounded-xl p-3">
          <UserButton />
          <div className="min-w-0">
            <p className="text-xs font-bold text-white truncate">{userName}</p>
            <p className="text-[11px] text-zinc-400 truncate">{userEmail}</p>
          </div>
        </div>

        <Link
          href="/"
          className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-xs font-semibold text-zinc-300 transition"
        >
          <FaExternalLinkAlt size={12} aria-hidden="true" />
          Voltar ao site público
        </Link>
      </div>
    </aside>
  );
}
