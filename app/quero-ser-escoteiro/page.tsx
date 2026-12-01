import { VisitProvider } from "@/components/visitContext";
import { BranchPicker } from "@/components/branchPicker";
import { VolunteerBanner } from "@/components/volunteerBanner";
import { VisitForm } from "@/components/visitForm";
import { ContactCard } from "@/components/contactCard";
import { FaqList } from "@/components/faqList";
import {
  siteConfig,
  ramosInfo,
  perfisContato,
  duvidasFrequentes,
} from "@/config/site";

export default function QueroSerEscoteiroPage() {
  return (
    <VisitProvider defaultBranch={ramosInfo[0].ramo}>
      <main className="w-full flex flex-col pt-32 sm:pt-36 pb-20">
        <section className="max-w-6xl mx-auto px-6 w-full text-center">
          <span className="text-xs font-bold uppercase tracking-[0.22em] text-main">
            30º GEMAPE • {siteConfig.local}
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white mt-3 leading-tight">
            Quero ser <span className="text-main-2">Escoteiro do 30º</span>
          </h1>
          <p className="text-zinc-300 text-base sm:text-lg max-w-2xl mx-auto mt-4 leading-relaxed">
            Recebemos jovens de 6,5 a 21 anos e adultos voluntários que desejam
            contribuir com a educação escoteira. Venha viver um sábado de
            atividade antes de fazer a inscrição.
          </p>
        </section>

        <section className="max-w-6xl mx-auto px-6 w-full mt-20">
          <div className="mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-main-2">
              Faixas Etárias
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
              Em qual fase você se encaixa?
            </h2>
          </div>

          <BranchPicker items={ramosInfo} />
          <VolunteerBanner />
        </section>

        <section
          id="agendar-visita"
          className="max-w-6xl mx-auto px-6 w-full mt-20 scroll-mt-28"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <VisitForm profiles={perfisContato} branches={ramosInfo} />

            <aside className="lg:col-span-5 space-y-5">
              <ContactCard />
              <FaqList items={duvidasFrequentes} />
            </aside>
          </div>
        </section>
      </main>
    </VisitProvider>
  );
}