import { textosAtividades } from "@/config/site";

export function ActivitiesHeader() {
  const { sobretitulo, titulo, descricao, ajuda } = textosAtividades.cabecalho;

  return (
    <section className="py-6 sm:py-8">
      <p className="text-xs font-bold uppercase tracking-[0.16em] text-main">{sobretitulo}</p>
      <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight mt-2">
        {titulo}
      </h1>
      <p className="text-sm sm:text-base text-zinc-400 max-w-xl mt-2.5 leading-relaxed">
        {descricao}
      </p>
      <p className="text-xs sm:text-sm text-zinc-500 mt-2">{ajuda}</p>
    </section>
  );
}
