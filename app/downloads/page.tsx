import { Suspense } from "react";
import { DocumentLoader } from "@/components/documentLoader";

export default function Downloads() {
  return (
    <main className="w-full flex flex-col pt-32 sm:pt-36 pb-20">
      <section className="max-w-6xl mx-auto px-6 w-full text-center">
        <span className="text-xs font-bold uppercase tracking-[0.22em] text-main">
          Central de Arquivos • 30º GEMAPE
        </span>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white mt-3 leading-tight">
          Documentos e <span className="text-main-2">Downloads</span>
        </h1>
        <p className="text-zinc-300 text-base sm:text-lg max-w-2xl mx-auto mt-4 leading-relaxed">
          Baixe fichas de inscrição, autorizações para acampamentos, guias de
          vestuário, calendários e materiais oficiais do grupo.
        </p>
      </section>

      <Suspense
        fallback={
          <p className="max-w-6xl mx-auto px-6 w-full mt-14 text-center text-sm text-zinc-400">
            Carregando arquivos…
          </p>
        }
      >
        <DocumentLoader />
      </Suspense>
    </main>
  );
}