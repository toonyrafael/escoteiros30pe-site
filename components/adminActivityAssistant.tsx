"use client";

import { useState } from "react";
import { FaMagic } from "react-icons/fa";
import { draftActivityAction } from "@/app/admin/activityActions";
import { ActionFeedback, type ActionState } from "@/components/actionFeedback";
import { AdminButton } from "@/components/adminButton";
import { AdminTextarea } from "@/components/adminTextarea";
import type { ActivityDraft } from "@/utils/AiProviders";

interface AdminActivityAssistantProps {
  onDraft: (draft: ActivityDraft) => void;
}

export function AdminActivityAssistant({ onDraft }: AdminActivityAssistantProps) {
  const [text, setText] = useState("");
  const [pending, setPending] = useState(false);
  const [feedback, setFeedback] = useState<ActionState>(null);

  async function handleGenerate() {
    setPending(true);
    setFeedback(null);

    try {
      const result = await draftActivityAction(text);

      if (result.error !== undefined) {
        setFeedback({ error: result.error });
        return;
      }

      onDraft(result.draft);
      setFeedback({ success: "Campos preenchidos abaixo. Revise antes de publicar." });
    } catch {
      setFeedback({ error: "Não foi possível falar com a IA agora." });
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6 space-y-4">
      <div>
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <FaMagic className="text-main" aria-hidden="true" />
          Assistente de atividades (IA)
        </h3>
        <p className="text-sm text-zinc-400 mt-1">
          Escreva do seu jeito e a IA preenche o formulário. Ela não publica nada: você
          revisa e confirma.
        </p>
      </div>

      <AdminTextarea
        label="Descreva a atividade"
        value={text}
        onChange={(event: { target: { value: string } }) => setText(event.target.value)}
        maxLength={2000}
        placeholder="Ex: Acampamento de lobinhos e escoteiros no sábado que vem, no Sítio Boa Vista. Levar saco de dormir e lanterna."
      />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <ActionFeedback state={feedback} />

        <AdminButton
          type="button"
          variant="secondary"
          disabled={pending || !text.trim()}
          onClick={handleGenerate}
        >
          <FaMagic aria-hidden="true" />
          {pending ? "Gerando..." : "Preencher com IA"}
        </AdminButton>
      </div>
    </div>
  );
}
