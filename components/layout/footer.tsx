import Image from "next/image";
import Link from "next/link";
import { FaCalendarAlt, FaInstagram, FaList, FaWhatsapp } from "react-icons/fa";

export default function Footer() {
  const instagramLink = "https://www.instagram.com/30gemape/";
  const whatsappLink =
    "https://wa.me/5581994535323?text=Olá,%20gostaria%20de%20saber%20informações%20do%2030º%20Grupo%20Escoteiro%20Mathias%20de%20Albuquerque!%20";

  return (
    <footer className="w-full border-t border-zinc-800 bg-zinc-950 text-white">
      <section className="max-w-6xl mx-auto px-6 py-12 flex flex-col md:flex-row justify-between items-start md:items-center gap-10">
        <div className="max-w-md space-y-4">
          <div className="flex items-center gap-4">
            <Image
              src="/logo.png"
              className="w-auto h-12"
              alt="Logo do grupo escoteiro"
              width={48}
              height={48}
            />
            <div className="flex flex-col">
              <h2 className="font-bold text-base text-white">
                Grupo Escoteiro Mathias de Albuquerque
              </h2>
              <p className="text-sm text-main-2">Sempre Alerta desde 2005</p>
            </div>
          </div>

          <p className="text-xs text-zinc-400 leading-relaxed">
            Grupo escoteiro voluntário em Pernambuco, filiado à União dos
            Escoteiros do Brasil (UEB).
          </p>

          <div className="flex items-center gap-5 pt-2">
            <Image
              src="/ueb.png"
              alt="União dos Escoteiros do Brasil"
              width={120}
              height={48}
              className="h-9 w-auto object-contain"
            />
            <Image
              src="/uebpe.png"
              alt="Escoteiros do Brasil - Pernambuco"
              width={180}
              height={48}
              className="h-9 w-auto object-contain brightness-0 invert opacity-80"
            />
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-lg font-bold text-white">Contato</h2>
          <ul className="flex flex-col gap-2.5 text-white">
            <li className="text-sm">
              <Link href="/atividades" className="flex items-center gap-2 hover:text-main-2 transition">
                <FaCalendarAlt size={16} className="text-white" />
                Reuniões aos sábados, 09h às 12h
              </Link>
            </li>
            <li className="text-sm">
              <Link href="/quero-ser-escoteiro" className="flex items-center gap-2 hover:text-main-2 transition">
                <FaList size={16} className="text-white" />
                Quero ir em uma atividade
              </Link>
            </li>
            <li className="text-sm">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-main-2 transition"
              >
                <FaWhatsapp size={17} className="text-whatsapp" />
                (81) 99453-5323
              </a>
            </li>
            <li className="text-sm">
              <a
                href={instagramLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-main-2 transition"
              >
                <FaInstagram size={17} className="text-instagram" />
                @30gemape
              </a>
            </li>
          </ul>
        </div>
      </section>

      <div className="py-4 border-t border-zinc-800/80 flex justify-center items-center w-full text-zinc-500">
        <p className="text-xs">© 30º Grupo Escoteiro Mathias de Albuquerque · Sempre Alerta</p>
      </div>
    </footer>
  );
}