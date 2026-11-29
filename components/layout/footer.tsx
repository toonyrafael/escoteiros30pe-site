import Image from "next/image";
import Link from "next/link";
import { FaCalendarAlt, FaInstagram, FaList, FaWhatsapp } from "react-icons/fa";

export default function Footer() {
  const instagramLink = "https://www.instagram.com/30gemape/";
  const whatsappLink =
    "https://wa.me/5581994535323?text=Olá,%20gostaria%20de%20saber%20informações%20do%2030º%20Grupo%20Escoteiro%20Mathias%20de%20Albuquerque!%20";

  return (
    <footer className="w-full border-t border-zinc-800 bg-zinc-950 text-white">
      <section className="max-w-6xl mx-auto px-6 py-7 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="max-w-md space-y-2.5">
          <div className="flex items-center gap-3">
            <Image
              src="/logo.png"
              className="w-auto h-10"
              alt="Logo do grupo escoteiro"
              width={40}
              height={40}
            />
            <div className="flex flex-col">
              <h2 className="font-bold text-sm text-white leading-snug">
                Grupo Escoteiro Mathias de Albuquerque
              </h2>
              <p className="text-xs text-main-2">Sempre Alerta desde 2005</p>
            </div>
          </div>

          <p className="text-xs text-zinc-400 leading-relaxed">
            Grupo escoteiro voluntário em Pernambuco, filiado à União dos
            Escoteiros do Brasil (UEB).
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <Image
              src="/ueb.png"
              alt="União dos Escoteiros do Brasil"
              width={100}
              height={36}
              className="h-8 w-auto object-contain brightness-0 invert opacity-85"
            />
            <Image
              src="/uebpe.png"
              alt="Escoteiros do Brasil - Pernambuco"
              width={150}
              height={36}
              className="h-7 w-auto object-contain brightness-0 invert opacity-85"
            />
            <Image
              src="/wosm.png"
              alt="World Scouting (WOSM)"
              width={120}
              height={36}
              className="h-7 w-auto object-contain rounded-sm"
            />
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <h2 className="text-sm font-bold uppercase tracking-wider text-main">
            Contato
          </h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-1.5 text-white">
            <li className="text-xs">
              <Link
                href="/atividades"
                className="flex items-center gap-2 hover:text-main-2 transition"
              >
                <FaCalendarAlt size={14} className="text-zinc-400" />
                Reuniões aos sábados, 09h às 12h
              </Link>
            </li>
            <li className="text-xs">
              <Link
                href="/quero-ser-escoteiro"
                className="flex items-center gap-2 hover:text-main-2 transition"
              >
                <FaList size={14} className="text-zinc-400" />
                Quero ir em uma atividade
              </Link>
            </li>
            <li className="text-xs">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-main-2 transition"
              >
                <FaWhatsapp size={15} className="text-whatsapp" />
                (81) 99453-5323
              </a>
            </li>
            <li className="text-xs">
              <a
                href={instagramLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-main-2 transition"
              >
                <FaInstagram size={15} className="text-instagram" />
                @30gemape
              </a>
            </li>
          </ul>
        </div>
      </section>

      <div className="py-3 border-t border-zinc-800/80 flex justify-center items-center w-full text-zinc-500">
        <p className="text-xs">© 30º Grupo Escoteiro Mathias de Albuquerque · Sempre Alerta</p>
      </div>
    </footer>
  );
}