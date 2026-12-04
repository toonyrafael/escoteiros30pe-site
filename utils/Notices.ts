// Dados e texto do pedido de aviso (usado no navegador e no servidor).

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

export const CHANNELS = ["WhatsApp", "SMS", "E-mail"] as const;
export const AUDIENCES = ["pais e responsáveis", "escoteiros", "chefia"] as const;

export interface NoticeData {
  name: string;
  date: string;
  time: string;
  location: string;
  details: string;
  branches: string[];
  channel: string;
  audience: string;
}

export function buildNoticePrompt(notice: NoticeData): string {
  const date = new Date(`${notice.date}T00:00`).toLocaleDateString("pt-BR", {
    weekday: "long",
    day: "2-digit",
    month: "long",
  });
  const lines = [
    ["Atividade", notice.name],
    ["Data", date],
    ["Horário", notice.time],
    ["Local", notice.location],
    ["Ramos", notice.branches.join(", ")],
    ["Detalhes", notice.details],
  ]
    .filter(([, value]) => value)
    .map(([label, value]) => `- ${label}: ${value}`);

  return `Escreva um aviso para ${notice.audience} no canal ${notice.channel} sobre esta atividade:\n${lines.join("\n")}`;
}