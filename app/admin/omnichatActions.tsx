"use server";

import { auth } from "@clerk/nextjs/server";
import { GroqError, generateReply } from "@/utils/AiProviders";
import type { ChatMessage } from "@/utils/Notices";

const MAX_MESSAGES = 20;
const MAX_LENGTH = 4000;

export type NoticeResult = { reply: string } | { error: string };

export async function generateNoticeAction(messages: ChatMessage[]): Promise<NoticeResult> {
  const { userId } = await auth();
  if (!userId) return { error: "Faça login para usar a IA." };

  const valid =
    Array.isArray(messages) &&
    messages.length > 0 &&
    messages.every(
      (message) =>
        (message?.role === "user" || message?.role === "assistant") &&
        typeof message.content === "string" &&
        message.content.length <= MAX_LENGTH * 2,
    ) &&
    messages[messages.length - 1].content.length <= MAX_LENGTH;
  if (!valid) return { error: "Mensagem inválida ou longa demais." };

  try {
    const recent = messages.slice(-MAX_MESSAGES).map(({ role, content }) => ({ role, content }));
    return { reply: await generateReply(recent) };
  } catch (cause) {
    console.error("Groq:", cause);
    return {
      error:
        cause instanceof GroqError
          ? cause.message
          : "Não foi possível gerar o texto agora. Tente novamente.",
    };
  }
}