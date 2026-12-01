"use client";

import { useState } from "react";
import { FaPaperPlane, FaUserPlus } from "react-icons/fa";
import { useVisit, type Profile } from "@/components/visitContext";
import type { BranchPickerItem } from "@/components/branchPicker";
import { whatsappLink } from "@/config/site";

interface VisitFormProps {
  profiles: { id: Profile; label: string }[];
  branches: BranchPickerItem[];
}

export function VisitForm({ profiles, branches }: VisitFormProps) {
  const { profile, setProfile, branch, setBranch } = useVisit();
  const [nome, setNome] = useState("");
  const [observacao, setObservacao] = useState("");
  const [nomeInvalido, setNomeInvalido] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!nome.trim()) {
      setNomeInvalido(true);
      document.getElementById("nome")?.focus();
      return;
    }

    const selecionado = branches.find((r) => r.ramo === branch) ?? branches[0];
    const textoRamo = `${selecionado.nome} (${selecionado.idade})`;

    const tipoTexto =
      profile === "responsavel"
        ? `Sou responsável por um jovem (${textoRamo})`
        : profile === "jovem"
          ? `Sou jovem interessado no ${textoRamo}`
          : "Tenho interesse em atuar como adulto voluntário (escotista/dirigente)";

    const linhas = [
      "Olá! Gostaria de agendar uma visita no 30º Grupo Escoteiro Mathias de Albuquerque.",
      "",
      `• Nome: ${nome.trim()}`,
      `• Perfil: ${tipoTexto}`,
    ];

    if (observacao.trim()) {
      linhas.push(`• Observação: ${observacao.trim()}`);
    }

    window.open(whatsappLink(linhas.join("\n")), "_blank", "noopener,noreferrer");
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="lg:col-span-7 rounded-3xl bg-zinc-950 border border-zinc-800 p-7 sm:p-9 space-y-6"
    >
      <div>
        <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-main">
          <FaUserPlus size={13} />
          Pré-agendamento via WhatsApp
        </span>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
          Agende sua visita
        </h2>
        <p className="text-sm text-zinc-400 mt-2">
          Preencha os campos abaixo e enviaremos sua mensagem já formatada para
          o WhatsApp da nossa equipe.
        </p>
      </div>

      <fieldset className="space-y-2">
        <legend className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-2">
          Quem está entrando em contato?
        </legend>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {profiles.map((opcao) => {
            const ativo = profile === opcao.id;
            return (
              <button
                key={opcao.id}
                type="button"
                aria-pressed={ativo}
                onClick={() => setProfile(opcao.id)}
                className={`px-4 py-3 rounded-xl text-xs font-bold border transition cursor-pointer ${
                  ativo
                    ? "bg-main text-white border-main"
                    : "bg-zinc-900 text-zinc-300 border-zinc-800 hover:border-main"
                }`}
              >
                {opcao.label}
              </button>
            );
          })}
        </div>
      </fieldset>

      <div className="space-y-2">
        <label
          htmlFor="nome"
          className="block text-xs font-bold uppercase tracking-wider text-zinc-300"
        >
          Seu nome completo
        </label>
        <input
          id="nome"
          type="text"
          value={nome}
          onChange={(e) => {
            setNome(e.target.value);
            if (nomeInvalido) setNomeInvalido(false);
          }}
          aria-invalid={nomeInvalido}
          aria-describedby={nomeInvalido ? "nome-erro" : undefined}
          placeholder="Digite seu nome"
          className="w-full px-4 py-3.5 rounded-xl bg-zinc-900 border border-zinc-800 text-white placeholder:text-zinc-500 text-sm focus:outline-none focus:border-main transition aria-invalid:border-red-500"
        />
        {nomeInvalido && (
          <p id="nome-erro" role="alert" className="text-xs text-red-400">
            Informe seu nome para continuar.
          </p>
        )}
      </div>

      {profile !== "voluntario" && (
        <div className="space-y-2">
          <label
            htmlFor="ramo"
            className="block text-xs font-bold uppercase tracking-wider text-zinc-300"
          >
            Faixa etária / Ramo de interesse
          </label>
          <select
            id="ramo"
            value={branch}
            onChange={(e) => setBranch(e.target.value as typeof branch)}
            className="w-full px-4 py-3.5 rounded-xl bg-zinc-900 border border-zinc-800 text-white text-sm focus:outline-none focus:border-main transition"
          >
            {branches.map((item) => (
              <option key={item.ramo} value={item.ramo}>
                {item.nome} ({item.idade})
              </option>
            ))}
          </select>
        </div>
      )}

      <div className="space-y-2">
        <label
          htmlFor="observacao"
          className="block text-xs font-bold uppercase tracking-wider text-zinc-300"
        >
          Dúvida ou melhor sábado para visita (opcional)
        </label>
        <textarea
          id="observacao"
          rows={3}
          value={observacao}
          onChange={(e) => setObservacao(e.target.value)}
          placeholder="Ex.: Gostaria de levar meu filho de 9 anos no próximo sábado."
          className="w-full px-4 py-3.5 rounded-xl bg-zinc-900 border border-zinc-800 text-white placeholder:text-zinc-500 text-sm focus:outline-none focus:border-main transition resize-none"
        />
      </div>

      <button
        type="submit"
        className="w-full px-6 py-4 rounded-xl bg-main hover:bg-main-2 text-white font-bold text-sm flex items-center justify-center gap-2 transition cursor-pointer shadow-lg"
      >
        <FaPaperPlane size={15} />
        Enviar agendamento no WhatsApp
      </button>
    </form>
  );
}