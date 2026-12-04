import Image from "next/image";
import Link from "next/link";
import { FaCampground, FaWhatsapp } from "react-icons/fa";
import { BranchCard } from "@/components/branchCard";
import { whatsappLink, ramos, elementosMetodo, textosInicio } from "@/config/site";
import { getTexts } from "@/utils/Content";
import { readSiteSettings } from "@/utils/Settings";

export default async function Home() {
  const [textos, settings, elementos] = await Promise.all([
    getTexts("inicio", textosInicio),
    readSiteSettings(),
    Promise.all(
      elementosMetodo.map(async (item, index) => ({
        ...(await getTexts(`metodo.elemento${index + 1}`, {
          titulo: item.titulo,
          descricao: item.descricao,
        })),
        posicao: item.posicao,
      })),
    ),
  ]);

  return (
    <main className="w-full flex flex-col">
      <section className="relative w-full min-h-[88vh] flex items-center justify-center overflow-hidden">
        <Image
          src="/fundo.jpg"
          alt="Jovens do 30º Grupo Escoteiro Mathias de Albuquerque"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_30%]"
        />
        <div className="absolute inset-0 bg-linear-to-b from-black/80 via-black/55 to-black-2" />

        <div className="relative z-10 max-w-5xl mx-auto px-6 pt-28 pb-16 text-center flex flex-col items-center">
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.22em] text-white mb-5">
            {settings.lema} • {settings.endereco}
          </p>

          <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white leading-[1.03] max-w-5xl">
            <span className="block">{textos.tituloLinha1}</span>
            <span className="block text-main-2">{textos.tituloDestaque}</span>
          </h1>

          <p className="mt-6 text-base sm:text-lg text-zinc-300 max-w-2xl leading-relaxed">
            {textos.descricao}
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-20 w-full">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-widest text-main">
            {textos.ramosSobretitulo}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2">
            {textos.ramosTitulo}
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base mt-3">
            {textos.ramosTexto}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ramos.map((ramo) => (
            <BranchCard key={ramo.ramo} data={ramo} />
          ))}
        </div>
      </section>

      <section className="relative w-full bg-zinc-950 border-t border-zinc-800 py-24 overflow-hidden">
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 220"
          fill="none"
          className="pointer-events-none absolute bottom-0 left-0 w-full h-44 text-zinc-900 opacity-70"
          preserveAspectRatio="none"
        >
          <path
            d="M0 220 L180 95 L340 175 L560 70 L780 185 L1030 90 L1240 165 L1440 100 L1440 220 Z"
            fill="currentColor"
          />
          <path d="M980 220 L1035 145 L1090 220 Z" fill="#18181b" />
          <path d="M1035 145 L1053 220 L1017 220 Z" fill="#09090b" />
          <path
            d="M120 220 L140 155 L160 220 Z M126 185 L140 138 L154 185 Z"
            fill="#18181b"
          />
          <path
            d="M1290 220 L1315 145 L1340 220 Z M1298 178 L1315 125 L1332 178 Z"
            fill="#18181b"
          />
        </svg>

        <div className="relative z-10 max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-main-2">
                <FaCampground size={14} />
                {textos.metodoSobretitulo}
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2">
                {textos.metodoTitulo}
              </h2>
            </div>
            <Link
              href="/atividades"
              className="text-sm font-semibold text-main hover:text-main-2 transition"
            >
              {textos.metodoLink}
            </Link>
          </div>

          <div className="overflow-x-auto pb-4 -mx-6 px-6 lg:overflow-visible lg:mx-0 lg:px-0">
            <div className="min-w-220">
              <div className="grid grid-cols-8 pl-[3.5%] pr-[1.5%] gap-2 items-end mb-2">
                {elementos.map((item, index) => (
                  <div key={`top-${index}`} className="text-center px-1">
                    {item.posicao === "cima" && (
                      <>
                        <h3 className="text-xs xl:text-sm font-bold text-white leading-tight">
                          {item.titulo}
                        </h3>
                        <p className="text-[11px] text-zinc-400 mt-1 leading-snug">
                          {item.descricao}
                        </p>
                      </>
                    )}
                  </div>
                ))}
              </div>

              <div className="relative w-full">
                <Image
                  src="/elementos.png"
                  alt="Os 8 elementos do Método Escoteiro"
                  width={1600}
                  height={380}
                  sizes="(min-width: 1152px) 1104px, 880px"
                  className="w-full h-auto select-none"
                />
              </div>

              <div className="grid grid-cols-8 pl-[3.5%] pr-[1.5%] gap-2 items-start mt-2">
                {elementos.map((item, index) => (
                  <div
                    key={`bottom-${index}`}
                    className="text-center px-1"
                  >
                    {item.posicao === "baixo" && (
                      <>
                        <h3 className="text-xs xl:text-sm font-bold text-white leading-tight">
                          {item.titulo}
                        </h3>
                        <p className="text-[11px] text-zinc-400 mt-1 leading-snug">
                          {item.descricao}
                        </p>
                      </>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <p className="lg:hidden text-center text-[11px] text-zinc-500 mt-2">
            Arraste para o lado para ver todos os elementos →
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-20 w-full">
        <div className="grid md:grid-cols-2 overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900">
          <div className="p-8 sm:p-12 flex flex-col justify-center">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
              {textos.visitaTitulo}
            </h2>

            <p className="text-zinc-300 mt-4 leading-relaxed">
              {textos.visitaTexto}
            </p>

            <div className="flex flex-col sm:flex-row gap-3 mt-8">
              <a
                href={whatsappLink(
                  "Olá, gostaria de agendar uma visita no 30º Grupo Escoteiro Mathias de Albuquerque!",
                  settings.whatsappNumero
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-xl bg-main hover:bg-main-2 text-white font-bold text-sm flex items-center justify-center gap-2 transition"
              >
                <FaWhatsapp size={18} />
                {textos.botaoWhatsapp}
              </a>
              <Link
                href={settings.instagramUrl}
                className="px-6 py-3.5 rounded-xl border border-zinc-600 hover:border-main text-white font-bold text-sm text-center transition"
              >
                {textos.botaoFotos}
              </Link>
            </div>

            <p className="text-sm text-zinc-400 mt-6">
              {settings.horarioReuniao}
            </p>
          </div>

          <div className="relative min-h-65 md:min-h-full">
            <Image
              src="/visita.jpg"
              alt="Lobinhos e escoteiros do 30º GEMAPE fazendo a saudação escoteira em atividade de sábado"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover object-[center_35%]"
            />
            <div className="absolute inset-0 bg-linear-to-r from-zinc-900/60 via-transparent to-transparent hidden md:block" />
          </div>
        </div>
      </section>
    </main>
  );
}