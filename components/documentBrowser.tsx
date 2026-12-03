"use client";

import { useState } from "react";
import { FaFolderOpen, FaSearch, FaWhatsapp } from "react-icons/fa";
import { DocumentCard, type DocumentCardData } from "@/components/documentCard";
import { whatsappLink } from "@/config/site";

const ALL = "Todos";

function normalize(text: string) {
  return text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
}

export function DocumentBrowser({ files }: { files: DocumentCardData[] }) {
  const [category, setCategory] = useState(ALL);
  const [query, setQuery] = useState("");

  const categories = [
    ALL,
    ...Array.from(
      new Set(files.map((f) => f.categoria).filter((c): c is string => Boolean(c)))
    ).sort((a, b) => a.localeCompare(b, "pt-BR")),
  ];

  const term = normalize(query.trim());
  const filtered = files.filter((file) => {
    const matchesCategory = category === ALL || file.categoria === category;
    const haystack = normalize(
      [file.titulo, file.descricao, file.categoria, file.formato, file.arquivo]
        .filter(Boolean)
        .join(" ")
    );
    return matchesCategory && (term === "" || haystack.includes(term));
  });

  function clearFilters() {
    setQuery("");
    setCategory(ALL);
  }

  return (
    <>
      {files.length > 0 && (
        <section className="max-w-6xl mx-auto px-6 w-full mt-14">
          <div className="rounded-3xl bg-zinc-950 border border-zinc-800 p-5 sm:p-6 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
            {categories.length > 1 && (
              <div className="flex flex-wrap items-center gap-2">
                {categories.map((cat) => {
                  const active = category === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setCategory(cat)}
                      className={`px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                        active
                          ? "bg-main text-white shadow-sm"
                          : "bg-zinc-900 text-zinc-300 hover:text-white border border-zinc-800 hover:border-main"
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            )}

            <div className="relative w-full lg:w-72 shrink-0 lg:ml-auto">
              <FaSearch
                size={13}
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar documento..."
                aria-label="Buscar documento"
                className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-white placeholder:text-zinc-500 text-xs sm:text-sm focus:outline-none focus:border-main transition"
              />
            </div>
          </div>
        </section>
      )}

      <section className="max-w-6xl mx-auto px-6 w-full mt-10">
        <p aria-live="polite" className="sr-only">
          {filtered.length} {filtered.length === 1 ? "arquivo encontrado" : "arquivos encontrados"}
        </p>

        {filtered.length === 0 ? (
          <div className="rounded-3xl bg-zinc-950 border border-zinc-800 p-12 text-center space-y-3">
            <FaFolderOpen className="mx-auto text-zinc-500" size={32} />
            <h2 className="text-lg font-bold text-white">
              {files.length === 0
                ? "Nenhum arquivo disponível no momento"
                : "Nenhum arquivo encontrado"}
            </h2>
            <p className="text-sm text-zinc-400 max-w-md mx-auto">
              {files.length === 0
                ? "Os documentos do grupo ainda não foram publicados aqui."
                : "Tente limpar o termo pesquisado ou selecionar outra categoria acima."}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              {files.length > 0 && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="px-5 py-2.5 rounded-xl bg-main hover:bg-main-2 text-white text-xs font-bold uppercase tracking-wider transition cursor-pointer"
                >
                  Mostrar todos os arquivos
                </button>
              )}
              <a
                href={whatsappLink(
                  "Olá! Não encontrei o documento que preciso no site do 30º Grupo Escoteiro Mathias de Albuquerque."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-main text-white text-xs font-bold flex items-center gap-2 transition"
              >
                <FaWhatsapp size={13} />
                Pedir pelo WhatsApp
              </a>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((file) => (
              <DocumentCard key={file.arquivo} data={file} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}