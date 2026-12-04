"use client";

import { useActionState } from "react";
import { FaSave } from "react-icons/fa";
import { saveSiteSettingsAction } from "@/app/admin/actions";
import { ActionFeedback } from "@/components/actionFeedback";
import { AdminButton } from "@/components/adminButton";
import { AdminField } from "@/components/adminField";
import type { SiteSettings } from "@/utils/Settings";

export interface SettingsFieldData {
  nome: keyof SiteSettings;
  rotulo: string;
  tipo?: "text" | "url";
  modoEntrada?: "text" | "numeric";
}

interface AdminSettingsFormProps {
  settings: SiteSettings;
  fields: SettingsFieldData[];
}

export function AdminSettingsForm({ settings, fields }: AdminSettingsFormProps) {
  const [state, formAction, pending] = useActionState(saveSiteSettingsAction, null);

  return (
    <section aria-labelledby="settings-title" className="space-y-6">
      <div>
        <span className="text-xs font-bold uppercase tracking-widest text-main-2">
          Personalização
        </span>
        <h2
          id="settings-title"
          className="text-2xl sm:text-3xl font-extrabold text-white mt-1"
        >
          Configurações Gerais do Site
        </h2>
        <p className="text-sm text-zinc-400 mt-1">
          As alterações salvas aqui atualizam o rodapé, contatos e links
          institucionais em tempo real.
        </p>
      </div>

      <form
        action={formAction}
        className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6 sm:p-8 grid grid-cols-1 md:grid-cols-2 gap-5"
      >
        {fields.map((field) => (
          <AdminField
            key={field.nome}
            name={field.nome}
            label={field.rotulo}
            type={field.tipo ?? "text"}
            inputMode={field.modoEntrada}
            defaultValue={settings[field.nome]}
            required
          />
        ))}

        <div className="md:col-span-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-3 border-t border-zinc-800">
          <ActionFeedback state={state} />

          <AdminButton type="submit" disabled={pending}>
            <FaSave aria-hidden="true" />
            {pending ? "Salvando..." : "Salvar Configurações"}
          </AdminButton>
        </div>
      </form>
    </section>
  );
}