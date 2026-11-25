import Image from "next/image";
import Link from "next/link";
import {
  FaCalendarAlt,
  FaHammer,
  FaHandsHelping,
  FaMapMarkerAlt,
  FaShieldAlt,
  FaTree,
  FaUsers,
  FaWhatsapp,
} from "react-icons/fa";

export default function Home() {
  const whatsappLink =
    "https://wa.me/5581994535323?text=Olá,%20gostaria%20de%20agendar%20uma%20visita%20no%2030º%20Grupo%20Escoteiro%20Mathias%20de%20Albuquerque!";

  const ramos = [
    {
      nome: "Ramo Lobinho",
      idade: "6,5 a 10 anos",
      borda: "border-lobinho",
      badge: "text-lobinho bg-lobinho/10",
      descricao:
        "Inspirado no Livro da Jângal, desenvolve a socialização, criatividade e trabalho em matilha por meio de jogos e descobertas.",
    },
    {
      nome: "Ramo Escoteiro",
      idade: "11 a 14 anos",
      borda: "border-escoteiro",
      badge: "text-escoteiro bg-escoteiro/10",
      descricao:
        "Vida em equipe nas patrulhas, acampamentos, pioneirias, nós e amarras, explorando a natureza com autonomia.",
    },
    {
      nome: "Ramo Sênior",
      idade: "15 a 17 anos",
      borda: "border-senior",
      badge: "text-pioneiro bg-senior/20",
      descricao:
        "Superação de desafios físicos e mentais, jornadas, liderança jovem e preparação para decisões responsáveis.",
    },
    {
      nome: "Ramo Pioneiro",
      idade: "18 a 21 anos",
      borda: "border-pioneiro",
      badge: "text-pioneiro bg-pioneiro/10",
      descricao:
        "Integração à sociedade através do serviço comunitário, projetos de impacto social e desenvolvimento pessoal.",
    },
  ];

  const pilares = [
    {
      icon: FaHammer,
      titulo: "Aprender Fazendo",
      texto: "Atividades práticas ao ar livre que estimulam iniciativa, liderança e trabalho em equipe.",
    },
    {
      icon: FaTree,
      titulo: "Contato com a Natureza",
      texto: "Acampamentos, trilhas e vivências ambientais que ensinam respeito e sustentabilidade.",
    },
    {
      icon: FaHandsHelping,
      titulo: "Serviço ao Próximo",
      texto: "Ações comunitárias em Recife e formação de cidadãos ativos e solidários.",
    },
  ];

  return (
    <main className="w-full flex flex-col">
      <section className="relative w-full min-h-[88vh] flex items-center justify-center overflow-hidden">
        <Image
          src="/fundo.JPG"
          alt="Jovens do 30º Grupo Escoteiro Mathias de Albuquerque"
          fill
          priority
          className="object-cover object-top"
        />
        <div className="absolute inset-0 bg-linear-to-b from-black/80 via-black/55 to-black-2" />

        <div className="relative z-10 max-w-5xl mx-auto px-6 pt-28 pb-16 text-center flex flex-col items-center">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest bg-main/20 text-main-2 border border-main/40 mb-6">
            Sempre Alerta desde 2005 • Recife - PE
          </span>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-tight max-w-4xl">
            Grupo Escoteiro{" "}
            <span className="text-main-2"><br />Mathias de Albuquerque</span>
          </h1>

          <p className="mt-5 text-base sm:text-lg text-zinc-300 max-w-2xl leading-relaxed">
            Educação não formal, aventura ao ar livre e formação de caráter para
            crianças, adolescentes e jovens em Pernambuco.
          </p>

          <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
            <Link
              href="/quero-ser-escoteiro"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-main hover:bg-main-2 text-black font-bold text-sm uppercase tracking-wider transition shadow-lg"
            >
              Quero participar de uma atividade
            </Link>
            <Link
              href="/grupo"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/20 font-semibold text-sm uppercase tracking-wider backdrop-blur-sm transition"
            >
              Conheça o 30º GEMAPE
            </Link>
          </div>
        </div>
      </section>

      <section className="w-full border-y border-zinc-800 bg-zinc-950/90">
        <div className="max-w-6xl mx-auto px-6 py-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-main/15 text-main">
              <FaCalendarAlt size={22} />
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider text-zinc-400">
                Atividades Semanais
              </p>
              <p className="font-bold text-white text-sm sm:text-base">
                Todos os sábados, das 09h às 12h
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-main-2/15 text-main-2">
              <FaShieldAlt size={22} />
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider text-zinc-400">
                Instituição Oficial
              </p>
              <p className="font-bold text-white text-sm sm:text-base">
                Filiado à UEB / Região Escoteira de PE
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-escoteiro/15 text-escoteiro">
              <FaUsers size={22} />
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider text-zinc-400">
                Para Todas as Idades
              </p>
              <p className="font-bold text-white text-sm sm:text-base">
                Jovens de 6,5 a 21 anos e voluntários
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-20 w-full">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-widest text-main">
            Progressão Juvenil
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2">
            Um espaço para cada fase da juventude
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base mt-3">
            O Movimento Escoteiro divide os jovens por faixa etária para que cada
            etapa tenha desafios, jogos e responsabilidades adequadas.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ramos.map((ramo) => (
            <div
              key={ramo.nome}
              className={`bg-zinc-900/90 rounded-2xl p-6 border-t-4 ${ramo.borda} border-x border-b border-zinc-800 flex flex-col justify-between hover:bg-zinc-900 transition`}
            >
              <div>
                <span
                  className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${ramo.badge}`}
                >
                  {ramo.idade}
                </span>
                <h3 className="text-xl font-bold text-white mt-4 mb-2">
                  {ramo.nome}
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  {ramo.descricao}
                </p>
              </div>

              <Link
                href="/quero-ser-escoteiro"
                className="mt-6 inline-flex items-center text-xs font-bold uppercase tracking-wider text-main-2 hover:text-main transition"
              >
                Saiba como entrar →
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="w-full bg-zinc-950 border-t border-zinc-800 py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-main-2">
                Método Escoteiro
              </span>
              <h2 className="text-3xl font-extrabold text-white mt-2">
                Muito além de nós e acampamentos
              </h2>
            </div>
            <Link
              href="/atividades"
              className="text-sm font-semibold text-main hover:text-main-2 transition"
            >
              Ver calendário de atividades →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pilares.map((pilar) => {
              const IconComponent = pilar.icon;
              return (
                <div
                  key={pilar.titulo}
                  className="p-6 rounded-2xl bg-black-2 border border-zinc-800"
                >
                  <div className="w-12 h-12 rounded-xl bg-main/15 text-main flex items-center justify-center mb-4">
                    <IconComponent size={22} />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">
                    {pilar.titulo}
                  </h3>
                  <p className="text-sm text-zinc-400 leading-relaxed">
                    {pilar.texto}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-20 w-full">
        <div className="rounded-3xl bg-linear-to-r from-zinc-900 via-zinc-900 to-black border border-zinc-800 p-8 sm:p-12 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Venha nos visitar em um sábado de atividade
            </h2>
            <p className="text-zinc-300 text-sm sm:text-base mt-3 leading-relaxed">
              Quer conhecer o grupo de perto antes de fazer a inscrição ou tem
              interesse em atuar como adulto voluntário (escotista/dirigente)?
              Agende uma visita experimental sem compromisso.
            </p>
            <div className="mt-4 flex items-center gap-2 text-xs text-zinc-400">
              <FaMapMarkerAlt className="text-main" />
              <span>Recife, Pernambuco • Sábados das 09h às 12h</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto shrink-0">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-4 rounded-xl bg-escoteiro hover:opacity-90 text-black font-bold text-sm flex items-center justify-center gap-2 transition"
            >
              <FaWhatsapp size={18} />
              Falar no WhatsApp
            </a>
            <Link
              href="/galeria"
              className="px-6 py-4 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white font-semibold text-sm text-center transition"
            >
              Ver fotos das atividades
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}