"use client";

import { useActionState, useId, useState } from "react";
import { FaLock, FaShieldAlt } from "react-icons/fa";
import { cva } from "class-variance-authority";
import { updateEnvVariableAction } from "@/app/admin/actions";
import { ActionFeedback } from "@/components/actionFeedback";
import { AdminButton } from "@/components/adminButton";
import { AdminField, fieldStyles, labelStyles } from "@/components/adminField";

export interface EnvStatusItem {
  chave: string;
  rotulo: string;
  descricao: string;
  configurada: boolean;
}

const envBadge = cva("shrink-0 px-2.5 py-1 rounded-full text-[11px] font-bold", {
  variants: {
    configured: {
      true: "bg-emerald-400/15 text-emerald-400",
      false: "bg-zinc-800 text-zinc-400",
    },
  },
});

export function AdminEnvForm({ envStatus }: { envStatus: EnvStatusItem[] }) {
  const selectId = useId();
  const [selectedKey, setSelectedKey] = useState(envStatus[0]?.chave ?? "");
  const [state, formAction, pending] = useActionState(updateEnvVariableAction, null);

  const selected = envStatus.find((item) => item.chave === selectedKey);

  return (
    <section aria-labelledby="env-title" className="space-y-6">
      <div>
        <span className="text-xs font-bold uppercase tracking-widest text-main-2">
          Ambiente Seguro (Write-Only)
        </span>
        <h2
          id="env-title"
          className="text-2xl sm:text-3xl font-extrabold text-white mt-1"
        >
          Variáveis de Ambiente & Credenciais
        </h2>
        <p className="text-sm text-zinc-400 mt-1">
          Por segurança, nenhum valor atual do{" "}
          <code className="text-zinc-300">.env.local</code> é trafegado ou
          exibido na tela. Para alterar sua senha pessoal de login, clique no
          seu avatar do Clerk na barra lateral.
        </p>
      </div>

      <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6 space-y-3">
        <h3 className="text-sm font-bold text-white flex items-center gap-2 mb-4">
          <FaShieldAlt className="text-main" aria-hidden="true" />
          Status das chaves no servidor
        </h3>

        <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {envStatus.map((item) => (
            <li
              key={item.chave}
              className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-black-2 border border-zinc-800"
            >
              <div className="min-w-0">
                <p className="text-xs font-mono font-bold text-zinc-100 truncate">
                  {item.chave}
                </p>
                <p className="text-[11px] text-zinc-500 truncate">{item.rotulo}</p>
              </div>
              <span className={envBadge({ configured: item.configurada })}>
                {item.configurada ? "Configurada" : "Vazia"}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <form
        action={formAction}
        className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6 sm:p-8 space-y-5"
      >
        <div>
          <label htmlFor={selectId} className={labelStyles}>
            Selecione a variável de ambiente
          </label>
          <select
            id={selectId}
            name="key"
            value={selectedKey}
            onChange={(e) => setSelectedKey(e.target.value)}
            className={`${fieldStyles} font-mono`}
          >
            {envStatus.map((item) => (
              <option key={item.chave} value={item.chave}>
                {item.chave} — {item.rotulo}
              </option>
            ))}
          </select>
          <p className="text-xs text-zinc-500 mt-1.5">{selected?.descricao}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <AdminField
            label="Novo valor (oculto)"
            type="password"
            name="newValue"
            required
            autoComplete="new-password"
            placeholder="••••••••••••••••••••"
          />
          <AdminField
            label="Confirme o novo valor"
            type="password"
            name="confirmation"
            required
            autoComplete="new-password"
            placeholder="Repita exatamente o novo valor"
          />
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-3 border-t border-zinc-800">
          <ActionFeedback state={state} />

          <AdminButton type="submit" variant="secondary" disabled={pending}>
            <FaLock aria-hidden="true" />
            {pending ? "Sobrescrevendo..." : "Sobrescrever Credencial ENV"}
          </AdminButton>
        </div>
      </form>
    </section>
  );
}