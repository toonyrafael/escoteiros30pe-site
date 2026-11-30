import Image from "next/image";
import Link from "next/link";
import { getGroupYears } from "@/utils/Calendar";
import { siteConfig, ramosDescricao, secoesGrupo } from "@/config/site";
import { BranchTag } from "@/components/branchTag";
import { GroupSections } from "@/components/groupSections";

export default async function Group() {
  const anosDeGrupo = await getGroupYears();

  return (
    <main className="w-full flex flex-col">
      <section className="max-w-6xl mx-auto px-6 pt-32 sm:pt-40 pb-16 w-full grid lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white leading-[1.05]">
            Todo sábado, desde {siteConfig.fundadoEm}, a gente se encontra em
            Recife.
          </h1>
          <p className="text-zinc-300 mt-6 text-lg leading-relaxed max-w-lg">
            Somos o 30º Grupo Escoteiro Mathias de Albuquerque. Tudo aqui é
            tocado por voluntários.
          </p>
          <div className="flex items-end gap-4 mt-8">
            <span className="text-7xl font-extrabold text-main-2 leading-none">
              {anosDeGrupo}
            </span>
            <p className="text-zinc-400 pb-2 leading-snug">
              anos de grupo,
              <br />
              fundado em 23/05/{siteConfig.fundadoEm}
            </p>
          </div>
        </div>

        <div className="lg:col-span-6 relative aspect-4/3 rounded-3xl overflow-hidden">
          <Image
            src="/grupo.png"
            alt="Jovens e escotistas do 30º GEMAPE"
            fill
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </section>

      <GroupSections items={secoesGrupo} />

      <section className="max-w-6xl mx-auto px-6 py-16 w-full">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-8">
          Cada idade tem o seu ramo
        </h2>

        <div className="flex flex-col gap-3">
          {ramosDescricao.map((ramo) => (
            <BranchTag key={ramo.ramo} data={ramo} />
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-16 w-full">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 border-t border-zinc-800 pt-10">
          <p className="text-2xl sm:text-3xl font-extrabold text-white max-w-xl">
            Quer ver como é? Aparece num sábado.
          </p>
          <Link
            href="/quero-ser-escoteiro"
            className="px-7 py-4 rounded-xl bg-main hover:bg-main-2 text-white font-bold text-sm text-center transition shrink-0"
          >
            Agendar visita
          </Link>
        </div>
      </section>
    </main>
  );
}