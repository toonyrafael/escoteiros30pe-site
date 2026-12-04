import type { BranchCardData } from "@/components/branchCard";
import type { BranchTagData } from "@/components/branchTag";
import type { GroupSectionData } from "@/components/groupSections";
import type { BranchVariant } from "@/components/branchColor";
import type { Profile } from "@/components/visitContext";
import type { EnvStatusItem } from "@/components/adminEnvForm";
import type { SettingsFieldData } from "@/components/adminSettingsForm";
import type { ContentGroupData } from "@/components/adminContentGroup";


export const siteConfig = {
  nome: "30º Grupo Escoteiro Mathias de Albuquerque",
  fundadoEm: 2005,
  local: "Recife - PE",
  horarioAtividades: "Todo sábado, das 9h às 12h, em Recife.",
  horarioReuniao: "das 9h às 12h",
  instagram: "https://www.instagram.com/30gemape/",
  downloads: { pasta: "downloads" },
  whatsapp: {
    numero: process.env.NEXT_PUBLIC_WHATSAPP,
  },
} as const;

export const perfisContato = [
  { id: "responsavel", label: "Pai / Responsável" },
  { id: "jovem", label: "Jovem (até 21 anos)" },
  { id: "voluntario", label: "Adulto Voluntário" },
] satisfies { id: Profile; label: string }[];

export const instagramUsuario = `@${siteConfig.instagram.split("/").filter(Boolean).pop()}`;

export const diasSemana = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"] as const;

export const textosAtividades = {
  cabecalho: {
    sobretitulo: "Agenda do grupo",
    titulo: "Atividades de sábado",
    descricao:
      "Encontros de sábado, campos e eventos de cada ramo, com data, local e orientações num só lugar.",
    ajuda: "Ficou com alguma dúvida sobre uma atividade? Fale com a chefia do seu ramo.",
  },
  calendario: {
    rotulo: "Calendário",
    mesAnterior: "Mês anterior",
    proximoMes: "Próximo mês",
    hoje: "Hoje",
  },
  lista: {
    proximas: "Próximas",
    vazio: "Nenhuma atividade marcada por enquanto.",
    realizadasEm: "Já realizadas em",
  },
  detalhes: {
    abrir: "Abrir",
    fechar: "Fechar",
    local: "Local",
    localAConfirmar: "Local a confirmar",
    sobre: "Sobre a atividade",
    semFotos: "Esta atividade ainda não tem fotos.",
  },
  fotos: { nenhuma: "Sem fotos", uma: "1 foto", varias: "fotos" },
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
      "Hoje, o 30º GEMAPE vive um momento de consolidação, crescimento e reconhecimento nacional dentro do Movimento Escoteiro. As reuniões acontecem todos os sábados, das 9:00h às 12:00h, na sede da Madalena, atendendo crianças, adolescentes e jovens nos quatro ramos: Lobinho, Escoteiro, Sênior e Pioneiro. Certificado como Grupo Padrão Ouro pela União dos Escoteiros do Brasil nos ciclos 2024/2025 e 2025/2026, resultado do compromisso com a qualidade educativa, a gestão transparente e a capacitação contínua de seus chefes, o grupo segue ativo na comunidade recifense e conectado ao escotismo global por meio de eventos internacionais como o JOTA-JOTI, preparando novas gerações para deixar o mundo um pouco melhor do que o encontraram.",
  },
] satisfies GroupSectionData[];

export const ramosInfo = [
  {
    ramo: "lobinho",
    nome: "Ramo Lobinho",
    idade: "6,5 a 10 anos",
    resumo:
      "Jogos, criatividade e socialização em matilha inspirados no Livro da Jângal.",
  },
  {
    ramo: "escoteiro",
    nome: "Ramo Escoteiro",
    idade: "11 a 14 anos",
    resumo:
      "Vida em equipe nas patrulhas, acampamentos, pioneirias, nós e autonomia ao ar livre.",
  },
  {
    ramo: "senior",
    nome: "Ramo Sênior",
    idade: "15 a 17 anos",
    resumo:
      "Desafios físicos e mentais, jornadas, liderança jovem e tomada de decisões.",
  },
  {
    ramo: "pioneiro",
    nome: "Ramo Pioneiro",
    idade: "18 a 21 anos",
    resumo:
      "Projetos de impacto social, serviço comunitário e desenvolvimento pessoal.",
  },
] satisfies {
  ramo: BranchVariant;
  nome: string;
  idade: string;
  resumo: string;
}[];

export const duvidasFrequentes = [
  {
    pergunta: "O que levar na visita?",
    resposta:
      "Roupas leves e tênis confortável para atividades ao ar livre, garrafa de água individual e protetor solar. Não é necessário ter uniforme escoteiro nas primeiras visitas.",
  },
  {
    pergunta: "Preciso comprar o uniforme antes de começar?",
    resposta:
      "Não. Nas primeiras atividades o jovem participa com roupa leve e tênis confortável. O vestuário escoteiro só entra depois do período inicial de adaptação.",
  },
  {
    pergunta: "Qual a idade para participar do 30º GEMAPE?",
    resposta:
      "Jovens podem ingressar dos 6,5 aos 21 anos, divididos entre os Ramos Lobinho, Escoteiro, Sênior e Pioneiro. Maiores de 21 anos podem atuar como voluntários.",
  },
  {
    pergunta: "Posso visitar em qualquer sábado?",
    resposta: `Nossas reuniões ocorrem aos sábados, ${siteConfig.horarioReuniao}. Sempre recomendamos avisar antes pelo WhatsApp, pois em alguns sábados realizamos atividades externas ou acampamentos.`,
  },
] satisfies { pergunta: string; resposta: string }[];

export const camposConfiguracaoSite = [
  { nome: "nomeGrupo", rotulo: "Nome do Grupo" },
  { nome: "lema", rotulo: "Lema / Subtítulo" },
  { nome: "horarioReuniao", rotulo: "Horário das Reuniões" },
  { nome: "endereco", rotulo: "Endereço / Localização" },
  {
    nome: "whatsappNumero",
    rotulo: "WhatsApp (somente números com DDI 55)",
    modoEntrada: "numeric",
  },
  { nome: "instagramUrl", rotulo: "URL do Instagram", tipo: "url" },
] satisfies SettingsFieldData[];

export const configGroq = {
  fusoHorario: "America/Recife",
} as const;

export const variaveisAmbiente = [
  {
    chave: "DATABASE_URL",
    rotulo: "URL do Banco de Dados",
    descricao: "String de conexão do banco externo (ex: Neon/PostgreSQL).",
  },
  {
    chave: "SMTP_PASSWORD",
    rotulo: "Senha / Token de E-mail (SMTP)",
    descricao: "Credencial usada para envio de formulários de contato/inscrição.",
  },
    {
    chave: "GROQ_API_URL",
    rotulo: "Groq API URL",
    descricao: "Endereço completo da API de chat da Groq, terminando em /chat/completions.",
  },
  {
    chave: "GROQ_MODEL",
    rotulo: "Groq Modelo",
    descricao: "Nome do modelo usado pela IA (ex: openai/gpt-oss-120b).",
  }
] satisfies Omit<EnvStatusItem, "configurada">[];

export const textosInicio = {
  tituloLinha1: "Grupo Escoteiro",
  tituloDestaque: "Mathias de Albuquerque",
  descricao:
    "Educação não formal, aventura ao ar livre e formação de caráter para crianças, adolescentes e jovens em Pernambuco.",
  ramosSobretitulo: "Progressão Juvenil",
  ramosTitulo: "Um espaço para cada fase da juventude",
  ramosTexto:
    "O Movimento Escoteiro divide os jovens por faixa etária para que cada etapa tenha desafios, jogos e responsabilidades adequadas.",
  metodoSobretitulo: "Método Escoteiro",
  metodoTitulo: "Muito além de nós e acampamentos",
  metodoLink: "Ver calendário de atividades →",
  visitaTitulo: "Vem num sábado conhecer a gente",
  visitaTexto:
    "A visita é de graça e sem compromisso. Traga seu filho, ou venha você mesmo se quiser ser escotista voluntário. Gostou? A gente te ajuda com o registro na UEB.",
  botaoWhatsapp: "Falar no WhatsApp",
  botaoFotos: "Ver fotos das atividades",
};

export const textosGrupo = {
  titulo: "Todo sábado, desde {ano}, a gente se encontra em Recife.",
  descricao: "Somos o 30º Grupo Escoteiro Mathias de Albuquerque. Tudo aqui é tocado por voluntários.",
  anosLegenda: "anos de grupo,",
  fundacao: "fundado em 23/05/{ano}",
  ramosTitulo: "Cada idade tem o seu ramo",
  chamada: "Quer ver como é? Aparece num sábado.",
  botaoVisita: "Agendar visita",
};

export const textosDownloads = {
  sobretitulo: "Central de Arquivos • 30º GEMAPE",
  titulo: "Documentos e",
  tituloDestaque: "Downloads",
  descricao:
    "Baixe fichas de inscrição, autorizações para acampamentos, guias de vestuário, calendários e materiais oficiais do grupo.",
};

function textFields(prefix: string, texts: Record<string, string>) {
  return Object.entries(texts).map(([name, text]) => ({
    chave: `${prefix}.${name}`,
    rotulo: name.replace(/([A-Z0-9])/g, " $1").toLowerCase().replace(/^./, (c) => c.toUpperCase()),
    padrao: text,
  }));
}

export const gruposConteudo = [
  {
    id: "ramos",
    titulo: "Ramos",
    descricao: "Descrição exibida para cada ramo do grupo.",
    campos: ramosDescricao.map((item) => ({
      chave: `ramos.${item.ramo}.descricao`,
      rotulo: `Descrição: ${item.nome}`,
      padrao: item.texto,
    })),
  },
  {
    id: "inicio",
    titulo: "Página inicial",
    descricao: "Textos da página inicial.",
    campos: textFields("inicio", textosInicio),
  },
  {
    id: "metodo",
    titulo: "Método escoteiro",
    descricao: "Título e descrição de cada elemento do método.",
    campos: elementosMetodo.flatMap((item, index) =>
      textFields(`metodo.elemento${index + 1}`, { titulo: item.titulo, descricao: item.descricao }).map(
        (field) => ({ ...field, rotulo: `${field.rotulo}: ${item.titulo}` }),
      ),
    ),
  },
  {
    id: "grupo",
    titulo: "Página do grupo",
    descricao: "Use {ano} onde deve aparecer o ano de fundação.",
    campos: textFields("grupo", textosGrupo),
  },
  {
    id: "historia",
    titulo: "Nossa história",
    descricao: "Parágrafos sobre o grupo.",
    campos: secoesGrupo.map((item, index) => ({
      chave: `grupo.secao${index + 1}.texto`,
      rotulo: `Parágrafo ${index + 1}`,
      padrao: item.texto,
    })),
  },
  {
    id: "downloads",
    titulo: "Página de downloads",
    descricao: "Cabeçalho da página de downloads.",
    campos: textFields("downloads", textosDownloads),
  },
] satisfies ContentGroupData[];

export function whatsappLink(mensagem: string, numero: string | undefined = siteConfig.whatsapp.numero) {
  return `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;
}