import type { BranchCardData } from "@/components/branchCard";
import type { BranchTagData } from "@/components/branchTag";
import type { GroupSectionData } from "@/components/groupSections";

export const siteConfig = {
  nome: "30º Grupo Escoteiro Mathias de Albuquerque",
  fundadoEm: 2005,
  local: "Recife - PE",
  horarioAtividades: "Todo sábado, das 9h às 12h, em Recife.",
  instagram: "https://www.instagram.com/30gemape/",
  whatsapp: {
    numero: process.env.NEXT_PUBLIC_WHATSAPP,
  },
} as const;


export const ramos = [
  { ramo: "lobinho",   titulo: "Lobinho",   idade: "6,5 a 10 anos", href: "/quero-ser-escoteiro", simboloSrc: "/lobinho.png"},
  { ramo: "escoteiro", titulo: "Escoteiro", idade: "11 a 14 anos",  href: "/quero-ser-escoteiro", simboloSrc: "/escoteiro.png"},
  { ramo: "senior",    titulo: "Sênior",    idade: "15 a 17 anos",  href: "/quero-ser-escoteiro", simboloSrc: "/senior.png"},
  { ramo: "pioneiro",  titulo: "Pioneiro",  idade: "18 a 21 anos",  href: "/quero-ser-escoteiro", simboloSrc: "/pioneiro.png"},
] satisfies BranchCardData[];

export const elementosMetodo = [
  { titulo: "Promessa e Lei Escoteira", descricao: "Valores que guiam escolhas e caráter", posicao: "baixo" },
  { titulo: "Aprender Fazendo", descricao: "Prática ativa em cada atividade", posicao: "cima" },
  { titulo: "Natureza", descricao: "Acampamentos, trilhas e respeito ambiental", posicao: "baixo" },
  { titulo: "Envolvimento Comunitário", descricao: "Serviço ao próximo e cidadania em Recife", posicao: "cima" },
  { titulo: "Apoio de Adultos", descricao: "Escotistas voluntários acompanhando cada fase", posicao: "baixo" },
  { titulo: "Progressão Pessoal", descricao: "Desafios e conquistas no ritmo de cada jovem", posicao: "cima" },
  { titulo: "Marco Simbólico", descricao: "Mística e tradição que dão sentido à jornada", posicao: "baixo" },
  { titulo: "Sistema de Equipes", descricao: "Matilhas e patrulhas estimulando liderança", posicao: "cima" },
] as const;

export const ramosDescricao = [
  {
    ramo: "lobinho",
    nome: "Lobinho",
    idade: "6,5 a 10 anos",
    texto:
      "Jogos, histórias do Livro da Jângal e a vida em matilha. É a primeira turma de quem chega novo.",
  },
  {
    ramo: "escoteiro",
    nome: "Escoteiro",
    idade: "11 a 14 anos",
    texto:
      "Patrulhas, nós, amarras, acampamentos e cozinha mateira. Aqui o jovem começa a decidir as coisas.",
  },
  {
    ramo: "senior",
    nome: "Sênior",
    idade: "15 a 17 anos",
    texto:
      "Jornadas, desafios e liderança. O sênior planeja as próprias atividades.",
  },
  {
    ramo: "pioneiro",
    nome: "Pioneiro",
    idade: "18 a 21 anos",
    texto:
      "Projetos de serviço à comunidade e o planejamento do próprio projeto de vida.",
  },
] satisfies BranchTagData[];

export const secoesGrupo = [
  {
    imagem: "/escoteiros-fogueira-4x3.jpg",
    alt: "Jovens e escotistas do 30º GEMAPE reunidos ao ar livre",
    texto:
      "Fundado em maio de 2005 e filiado à União dos Escoteiros do Brasil (UEB, Região Pernambuco), o 30º Grupo Escoteiro Mathias de Albuquerque (30º GEMAPE) nasceu da união de chefes escoteiros voluntários, lideranças comunitárias e famílias recifenses com um propósito claro: oferecer um espaço de educação não formal voltado à formação do caráter, ao protagonismo juvenil e ao serviço ao próximo. Desde os primeiros passos, o grupo foi erguido pelo trabalho voluntário de adultos dedicados que doaram seu tempo para estruturar as primeiras seções, formar jovens líderes e consolidar a identidade do 30º/PE na capital pernambucana.",
  },
  {
    imagem: "/visita.jpg",
    alt: "Lobinhos e escoteiros fazendo a saudação escoteira",
    texto:
      "Desde a sua fundação, o grupo tem como sede a Rua Benfica, 198, no bairro da Madalena, Recife, funcionando dentro das instalações do Batalhão de Polícia de Choque (BPChoque) da Polícia Militar de Pernambuco. Essa parceria de longa data garantiu ao grupo um espaço seguro, acolhedor e estruturado para o desenvolvimento das atividades semanais, permitindo que gerações de jovens crescessem em contato com valores de cidadania, disciplina e espírito comunitário, além de projetar o grupo em desfiles cívicos, homenagens na Assembleia Legislativa de Pernambuco (ALEPE) e ações sociais ligadas aos Objetivos de Desenvolvimento Sustentável (ODS), como o projeto Mãos que Contribuem.",
  },
  {
    imagem: "/lobinhos-reunidos-4x3.jpg",
    alt: "Escoteiros e escotistas do 30º GEMAPE junto ao BPChoque",
    texto:
      "Construir uma história de mais de duas décadas também exigiu resiliência. Ao longo dessa caminhada, o 30º GEMAPE atravessou despedidas marcantes de chefes, colaboradores e antigos membros que deixaram um legado eterno na memória do grupo, além de ciclos naturais de saída e renovação de jovens e voluntários. O grupo enfrentou ainda desafios estruturais e operacionais importantes, com destaque para o período da pandemia, quando foi preciso reinventar as reuniões no formato remoto para manter a chama escoteira acesa até a retomada segura das atividades presenciais. A cada transição de diretoria, readequação do espaço físico na sede e atualização do programa educativo, o grupo soube se adaptar, amadurecer e sair mais forte.",
  },
  {
    imagem: "/grupo-policia.jpg",
    alt: "Foto de todo o grupo reunido na sede",
    destaque: true,
    texto:
      "Hoje, o 30º GEMAPE vive um momento de consolidação, crescimento e reconhecimento nacional dentro do Movimento Escoteiro. As reuniões acontecem todos os sábados, das 8h às 11h30, na sede da Madalena, atendendo crianças, adolescentes e jovens nos quatro ramos: Lobinho, Escoteiro, Sênior e Pioneiro. Certificado como Grupo Padrão Ouro pela União dos Escoteiros do Brasil nos ciclos 2024/2025 e 2025/2026, resultado do compromisso com a qualidade educativa, a gestão transparente e a capacitação contínua de seus chefes, o grupo segue ativo na comunidade recifense e conectado ao escotismo global por meio de eventos internacionais como o JOTA-JOTI, preparando novas gerações para deixar o mundo um pouco melhor do que o encontraram.",
  },
] satisfies GroupSectionData[];


export function whatsappLink(mensagem: string) {
  return `https://wa.me/${siteConfig.whatsapp.numero}?text=${encodeURIComponent(mensagem)}`;
}
