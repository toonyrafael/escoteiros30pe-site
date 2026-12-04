"use client";

import { useActionState } from "react";
import { FaSave } from "react-icons/fa";
import { saveContentAction } from "@/app/admin/actions";
import { ActionFeedback } from "@/components/actionFeedback";
import { AdminButton } from "@/components/adminButton";
import { AdminTextarea } from "@/components/adminTextarea";

export interface ContentFieldData {
  chave: string;
  rotulo: string;
  padrao: string;
}

export interface ContentGroupData {
  id: string;
  titulo: string;
  descricao?: string;
  campos: ContentFieldData[];
}

interface AdminContentGroupProps {
  group: ContentGroupData;
  overrides: Record<string, string>;
}

export function AdminContentGroup({ group, overrides }: AdminContentGroupProps) {
  const [state, formAction, pending] = useActionState(saveContentAction, null);

  return (
    <form
      action={formAction}
      className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6 sm:p-8 space-y-5"
    >
      <input type="hidden" name="grupo" value={group.id} />

      <div>
        <h3 className="text-lg font-bold text-white">{group.titulo}</h3>
        {group.descricao && (
          <p className="text-sm text-zinc-400 mt-1">{group.descricao}</p>
        )}
      </div>

      {group.campos.map((campo) => (
        <AdminTextarea
          key={campo.chave}
          name={campo.chave}
          label={campo.rotulo}
          defaultValue={overrides[campo.chave] ?? campo.padrao}
          hint="Apague tudo para voltar ao texto original."
        />
      ))}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-3 border-t border-zinc-800">
        <ActionFeedback state={state} />

        <AdminButton type="submit" disabled={pending}>
          <FaSave aria-hidden="true" />
          {pending ? "Salvando..." : `Salvar ${group.titulo}`}
        </AdminButton>
      </div>
    </form>
  );
}