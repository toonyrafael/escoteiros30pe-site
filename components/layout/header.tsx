"use client";

import { cva } from "class-variance-authority";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { FaChevronDown } from "react-icons/fa";
import HeaderLink from "@/components/headerLink";
import Icon from "@/components/icon";

const headerVariants = cva(
  `fixed top-0 left-0 w-full flex flex-col font-sans z-50 tracking-[1px] transition-all duration-300 ease-out`,
  {
    variants: {
      style: {
        classic: `px-4 lg:px-10`,
        new: `bg-black/60 backdrop-blur-md border-b border-white/10 px-4 lg:px-10 py-2 box-border border-solid`,
      },
      scrollBehavior: {
        classic: ``,
        new: ``,
        alt: ``,
      },
      scrolled: {
        true: ``,
        false: ``,
      },
    },
    compoundVariants: [
      {
        scrollBehavior: "classic",
        scrolled: false,
        className: "bg-linear-180 from-black to-transparent py-3 lg:py-4",
      },
      {
        scrollBehavior: "classic",
        scrolled: true,
        className: "bg-black-2 py-2",
      },
    ],
    defaultVariants: {
      style: "classic",
      scrollBehavior: "classic",
    },
  }
);

const navLinks = [
  { href: "/inicio", label: "INÍCIO", mobileLabel: "INÍCIO" },
  { href: "/grupo", label: "O GRUPO", mobileLabel: "O GRUPO" },
  { href: "/atividades", label: "ATIVIDADES", mobileLabel: "ATIVIDADES" },
  { href: "/downloads", label: "DOWNLOADS", mobileLabel: "DOWNLOADS" },
  {
    href: "/quero-ser-escoteiro",
    label: "QUERO SER ESCOTEIRO DO 30º",
    mobileLabel: "QUERO SER ESCOTEIRO",
  },
];

interface HeaderProps {
  style?: "classic" | "new";
  scrollBehavior?: "classic" | "new" | "alt";
  logoWidth?: number;
  logoHeight?: number;
  scrollLimit?: number;
  logoScrollBehavior?: "classic" | "none";
  autoHide?: boolean;
}

export default function Header({
  style,
  scrollBehavior,
  logoScrollBehavior,
  logoHeight = 80,
  logoWidth = 65,
  scrollLimit = 150,
  autoHide = true,
}: HeaderProps) {
  const pathname = usePathname();
  const [scrollY, setScrollY] = useState(0);
  const [menuAberto, setMenuAberto] = useState(false);
  const [headerOculto, setHeaderOculto] = useState(false);
  const ultimoScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const atual = window.scrollY;
      setScrollY(atual);

      if (atual <= 80) {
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

  useEffect(() => {
    setMenuAberto(false);
    setHeaderOculto(false);
  }, [pathname]);

  const isScrolled = scrollY >= scrollLimit;
  const esconderHeader = autoHide && headerOculto && !menuAberto;

  const paginaAtual =
    navLinks.find((link) => pathname.startsWith(link.href)) ?? navLinks[0];

  const outrasOpcoes = navLinks.filter(
    (link) => link.href !== paginaAtual.href
  );

  return (
    <header
      className={`${headerVariants({
        style,
        scrollBehavior,
        scrolled: isScrolled,
      })} ${menuAberto ? "bg-black-2!" : ""} ${
        esconderHeader ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      <div className="w-full max-w-7xl mx-auto flex items-center justify-between lg:justify-center">
        <div className="grid w-full grid-cols-[42px_1fr_42px] items-center gap-2 lg:hidden">
          <div onClick={() => setMenuAberto(false)}>
            <Icon
              image="/logo.png"
              href="/inicio"
              alt="Logo do grupo"
              height={52}
              width={42}
              isScrolled={isScrolled}
              scrollBehavior="none"
            />
          </div>

          <button
            type="button"
            onClick={() => setMenuAberto((prev) => !prev)}
            aria-expanded={menuAberto}
            className="justify-self-center py-2 text-xs sm:text-sm font-bold uppercase tracking-[0.14em] text-white hover:text-main-2 transition cursor-pointer truncate max-w-full"
          >
            {paginaAtual.mobileLabel}
          </button>

          <button
            type="button"
            onClick={() => setMenuAberto((prev) => !prev)}
            aria-label={menuAberto ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuAberto}
            className="justify-self-end p-2 -mr-2 text-main hover:text-main-2 transition cursor-pointer"
          >
            <FaChevronDown
              size={14}
              className={`transition-transform duration-300 ${
                menuAberto ? "rotate-180" : ""
              }`}
            />
          </button>
        </div>

        <nav className="hidden lg:block">
          <ul className="flex justify-center items-center gap-6 xl:gap-9">
            <li>
              <Icon
                image="/logo.png"
                href="/inicio"
                alt="Logo do grupo"
                height={logoHeight}
                width={logoWidth}
                isScrolled={isScrolled}
                scrollBehavior={logoScrollBehavior}
              />
            </li>
            {navLinks.map((link) => (
              <li key={link.href}>
                <HeaderLink href={link.href}>{link.label}</HeaderLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div
        aria-hidden={!menuAberto}
        className={`lg:hidden grid transition-all duration-300 ease-out ${
          menuAberto
            ? "grid-rows-[1fr] opacity-100 mt-3"
            : "grid-rows-[0fr] opacity-0 mt-0 pointer-events-none"
        }`}
      >
        <nav className="overflow-hidden">
          <ul className="flex flex-col items-center gap-4 border-t border-white/10 pt-4 pb-5 text-sm">
            {outrasOpcoes.map((link) => (
              <li key={link.href} onClick={() => setMenuAberto(false)}>
                <HeaderLink href={link.href}>{link.label}</HeaderLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}