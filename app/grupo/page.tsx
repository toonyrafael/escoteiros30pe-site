import Image from "next/image";
import Link from "next/link";
import { getGroupYears } from "@/utils/Calendar";
import { siteConfig, ramosDescricao, secoesGrupo, textosGrupo } from "@/config/site";
import { getTexts, readContentOverrides } from "@/utils/Content";
import { BranchTag } from "@/components/branchTag";
import { GroupSections } from "@/components/groupSections";

export default async function Group() {
  const [anosDeGrupo, textos, overrides] = await Promise.all([
    getGroupYears(),
    getTexts("grupo", textosGrupo),
    readContentOverrides(),
  ]);
  const ano = String(siteConfig.fundadoEm);
  const secoes = secoesGrupo.map((item, index) => ({
    ...item,
    texto: overrides[`grupo.secao${index + 1}.texto`] ?? item.texto,
  }));
  const descricoes = ramosDescricao.map((item) => ({
    ...item,
    texto: overrides[`ramos.${item.ramo}.descricao`] ?? item.texto,
  }));

  return (
    <main className="w-full flex flex-col">
      <section className="max-w-6xl mx-auto px-6 pt-32 sm:pt-40 pb-16 w-full grid lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white leading-[1.05]">
            {textos.titulo.replace("{ano}", ano)}
          </h1>
          <p className="text-zinc-300 mt-6 text-lg leading-relaxed max-w-lg">
            {textos.descricao}
          </p>
          <div className="flex items-end gap-4 mt-8">
            <span className="text-7xl font-extrabold text-main-2 leading-none">
              {anosDeGrupo}
            </span>
            <p className="text-zinc-400 pb-2 leading-snug">
              {textos.anosLegenda}
              <br />
              {textos.fundacao.replace("{ano}", ano)}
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

      <GroupSections items={secoes} />

      <section className="max-w-6xl mx-auto px-6 py-16 w-full">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-8">
          {textos.ramosTitulo}
        </h2>

        <div className="flex flex-col gap-3">
          {descricoes.map((ramo) => (
            <BranchTag key={ramo.ramo} data={ramo} />
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-16 w-full">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 border-t border-zinc-800 pt-10">
          <p className="text-2xl sm:text-3xl font-extrabold text-white max-w-xl">
            {textos.chamada}
          </p>
          <Link
            href="/quero-ser-escoteiro"
            className="px-7 py-4 rounded-xl bg-main hover:bg-main-2 text-white font-bold text-sm text-center transition shrink-0"
          >
            {textos.botaoVisita}
          </Link>
        </div>
      </section>
    </main>
  );
}