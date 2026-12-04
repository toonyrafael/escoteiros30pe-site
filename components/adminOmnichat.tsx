"use client";

import { useState, type FormEvent } from "react";
import { generateNoticeAction } from "@/app/admin/omnichatActions";
import { labelStyles } from "@/components/adminField";
import {
  AUDIENCES,
  CHANNELS,
  buildNoticePrompt,
  type ChatMessage,
  type NoticeData,
} from "@/utils/Notices";

const cardStyles = "bg-zinc-950 border border-zinc-800 rounded-xl p-4 space-y-3";
const inputStyles =
  "w-full mt-1 rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-2 text-sm text-white focus-visible:outline-2 focus-visible:outline-main";
const buttonStyles =
  "rounded-lg border border-main bg-main px-4 py-2 text-sm font-semibold text-white cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed";
const ghostStyles =
  "rounded-lg border border-zinc-700 px-3 py-1.5 text-xs font-semibold text-zinc-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed";

type Entry = ChatMessage & { label: string };
type ActivityData = Pick<NoticeData, "name" | "date" | "location" | "details" | "branches">;

export function AdminOmnichat({ activity }: { activity: ActivityData }) {
  const [time, setTime] = useState("08:00");
  const [channel, setChannel] = useState<string>(CHANNELS[0]);
  const [audience, setAudience] = useState<string>(AUDIENCES[0]);
  const [entries, setEntries] = useState<Entry[]>([]);
  const [input, setInput] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const [copied, setCopied] = useState<number | null>(null);

  const ready = Boolean(activity.name.trim() && activity.date);

  async function ask(content: string) {
    const question: Entry = { role: "user", content, label: "Você" };
    const history = [...entries, question];
    setEntries(history);
    setError("");
    setPending(true);
    try {
      const result = await generateNoticeAction(
        history.map(({ role, content }) => ({ role, content })),
      );
      if ("error" in result) throw new Error(result.error);
      setEntries([...history, { role: "assistant", content: result.reply, label: "Groq" }]);
    } catch (cause) {
      setEntries(entries);
      setInput((current) => current || (content.includes("\n") ? "" : content));
      setError(cause instanceof Error ? cause.message : String(cause));
    } finally {
      setPending(false);
    }
  }

  function send(event: FormEvent) {
    event.preventDefault();
    const content = input.trim();
    if (!content || pending) return;
    setInput("");
    void ask(content);
  }

  async function copy(text: string, index: number) {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(index);
      setTimeout(() => setCopied(null), 1500);
    } catch {
      setError("Não foi possível copiar. Selecione o texto e copie manualmente.");
    }
  }

  return (
    <div className="space-y-4">
      <section aria-labelledby="chat-title" className={cardStyles}>
        <h3 id="chat-title" className="text-base font-bold text-white">Conversa</h3>
        <p className="text-xs text-zinc-400">
          Gera um aviso com os dados do formulário de nova atividade.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          <label className={`block ${labelStyles}`}>
            Horário
            <input type="time" className={inputStyles} value={time} onChange={(e) => setTime(e.target.value)} />
          </label>
          <label className={`block ${labelStyles}`}>
            Canal
            <select className={inputStyles} value={channel} onChange={(e) => setChannel(e.target.value)}>
              {CHANNELS.map((item) => <option key={item}>{item}</option>)}
            </select>
          </label>
          <label className={`block ${labelStyles}`}>
            Público
            <select className={inputStyles} value={audience} onChange={(e) => setAudience(e.target.value)}>
              {AUDIENCES.map((item) => <option key={item}>{item}</option>)}
            </select>
          </label>
        </div>

        <button
          type="button"
          className={`w-full ${buttonStyles}`}
          disabled={pending || !ready}
          onClick={() => void ask(buildNoticePrompt({ ...activity, time, channel, audience }))}
        >
          {pending ? "Gerando..." : "Gerar texto"}
        </button>
        {!ready && <p className="text-xs text-zinc-500">Preencha o nome e a data da atividade.</p>}

        <div aria-live="polite" className="flex min-h-48 max-h-[60vh] flex-col gap-2.5 overflow-y-auto">
          {entries.length === 0 && <p className="text-sm text-zinc-500">Nenhuma mensagem ainda.</p>}
          {entries.map((entry, index) => (
            <div
              key={index}
              className={`rounded-xl border border-zinc-800 px-3 py-2.5 text-sm text-zinc-100 whitespace-pre-wrap wrap-break-word ${entry.role === "user" ? "bg-zinc-900" : ""}`}
            >
              <span className="mb-1 block text-xs text-zinc-400">{entry.label}</span>
              {entry.content}
              {entry.role === "assistant" && (
                <button type="button" className={`mt-2 block ${ghostStyles}`} onClick={() => void copy(entry.content, index)}>
                  {copied === index ? "Copiado!" : "Copiar"}
                </button>
              )}
            </div>
          ))}
        </div>
        {error && <p role="alert" className="text-sm text-red-400">{error}</p>}

        <form onSubmit={send} className="flex gap-2">
          <input
            aria-label="Mensagem"
            placeholder="Peça um ajuste: mais curto..."
            className="min-w-0 flex-1 rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-2 text-sm text-white focus-visible:outline-2 focus-visible:outline-main"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button type="submit" className={buttonStyles} disabled={pending || !input.trim()}>
            Enviar
          </button>
        </form>
        <button
          type="button"
          className={ghostStyles}
          disabled={pending || entries.length === 0}
          onClick={() => { setEntries([]); setError(""); }}
        >
          Limpar conversa
        </button>
      </section>
    </div>
  );
}