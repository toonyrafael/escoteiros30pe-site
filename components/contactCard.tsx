import { FaClock, FaInstagram, FaMapMarkerAlt, FaWhatsapp } from "react-icons/fa";
import {
  siteConfig,
  whatsappLink,
  instagramUsuario,
} from "@/config/site";

export function ContactCard() {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-white text-black p-5 sm:p-6 shadow-xl">
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 h-full w-1.5 bg-main"
      />

      <div className="pl-2 space-y-3">
        <div>
          <span className="text-[11px] font-extrabold uppercase tracking-widest text-main">
            Contato Direto
          </span>
          <h3 className="text-lg font-extrabold text-zinc-950 leading-tight">
            Fale com nossa equipe
          </h3>
        </div>

        <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-zinc-700">
          <span className="inline-flex items-center gap-1.5 font-medium">
            <FaClock className="text-main shrink-0" size={12} />
            Sábados, {siteConfig.horarioReuniao}
          </span>
          <span className="inline-flex items-center gap-1.5 font-medium">
            <FaMapMarkerAlt className="text-main shrink-0" size={12} />
            {siteConfig.local}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
          <a
            href={whatsappLink(
              "Olá, gostaria de saber informações sobre o 30º Grupo Escoteiro Mathias de Albuquerque!"
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3.5 py-2.5 rounded-xl bg-main hover:bg-main-2 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition"
          >
            <FaWhatsapp size={15} />
            Whatsapp
          </a>
          <a
            href={siteConfig.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3.5 py-2.5 rounded-xl bg-white hover:bg-zinc-100 text-zinc-950 border border-main font-bold text-xs flex items-center justify-center gap-1.5 transition"
          >
            <FaInstagram size={14} />
            {instagramUsuario}
          </a>
        </div>
      </div>
    </div>
  );
}