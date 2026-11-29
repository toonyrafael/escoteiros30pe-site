import type { RamoCardData } from "@/components/ramoCard";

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

export const ramos: RamoCardData[] = [
  { ramo: "lobinho",   titulo: "Lobinho",   idade: "6,5 a 10 anos", href: "/quero-ser-escoteiro", simboloSrc: "/lobinho.png"},
  { ramo: "escoteiro", titulo: "Escoteiro", idade: "11 a 14 anos",  href: "/quero-ser-escoteiro", simboloSrc: "/escoteiro.png"},
  { ramo: "senior",    titulo: "Sênior",    idade: "15 a 17 anos",  href: "/quero-ser-escoteiro", simboloSrc: "/senior.png"},
  { ramo: "pioneiro",  titulo: "Pioneiro",  idade: "18 a 21 anos",  href: "/quero-ser-escoteiro", simboloSrc: "/pioneiro.png"},
] satisfies RamoCardData[];;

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

export function whatsappLink(mensagem: string) {
  return `https://wa.me/${siteConfig.whatsapp.numero}?text=${encodeURIComponent(mensagem)}`;
}
