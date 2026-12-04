"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaExternalLinkAlt } from "react-icons/fa";

interface AdminHeaderProps {
  clerkControls: React.ReactNode;
}

export default function AdminHeader({ clerkControls }: AdminHeaderProps) {
  const [headerOculto, setHeaderOculto] = useState(false);
  const ultimoScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const atual = window.scrollY;
      const menuMobileAberto =
        document.documentElement.dataset.adminMenuOpen === "true";

      if (menuMobileAberto || atual <= 80) {
        setHeaderOculto(false);
      } else if (atual > ultimoScrollY.current + 8) {
        setHeaderOculto(true);
      } else if (atual < ultimoScrollY.current - 8) {
        setHeaderOculto(false);
      }

      ultimoScrollY.current = atual;
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full bg-zinc-950/95 backdrop-blur border-b border-zinc-800 px-6 h-16 flex items-center justify-between gap-4 transition-transform duration-300 ease-out ${
        headerOculto ? "-translate-y-full pointer-events-none" : "translate-y-0"
      }`}
    >
      <Link href="/admin" className="flex items-center gap-3">
        <Image
          src="/logo.png"
          alt="Logo 30º GEMAPE"
          width={32}
          height={32}
          className="w-auto h-8"
        />
        <div className="leading-tight">
          <span className="block text-[10px] font-bold uppercase tracking-widest text-main">
            Portal Admin
          </span>
          <span className="block text-xs font-extrabold text-white">
            30º GEMAPE
          </span>
        </div>
      </Link>

      {/* Controles do Clerk */}
      <div className="flex items-center gap-3">
        <Link
          href="/inicio"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-xs font-semibold text-zinc-300 transition"
        >
          <FaExternalLinkAlt size={11} />
          Ver site
        </Link>

        {clerkControls}
      </div>
    </header>
  );
}