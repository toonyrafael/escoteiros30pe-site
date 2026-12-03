import type { IconType } from "react-icons";
import {
  FaDownload,
  FaFileAlt,
  FaFileExcel,
  FaFileImage,
  FaFilePdf,
  FaFileWord,
} from "react-icons/fa";

export interface DocumentCardData {
  arquivo: string;
  href: string;
  titulo: string;
  formato: string;
  tamanho: string;
  atualizadoEm?: string;
  descricao?: string;
  categoria?: string;
}

const iconByFormat: Record<string, IconType> = {
  PDF: FaFilePdf,
  PNG: FaFileImage,
  JPG: FaFileImage,
  JPEG: FaFileImage,
  WEBP: FaFileImage,
  SVG: FaFileImage,
  DOC: FaFileWord,
  DOCX: FaFileWord,
  XLS: FaFileExcel,
  XLSX: FaFileExcel,
};

export function DocumentCard({ data }: { data: DocumentCardData }) {
  const { href, titulo, formato, tamanho, atualizadoEm, descricao, categoria } = data;
  const Icon = iconByFormat[formato] ?? FaFileAlt;

  return (
    <article className="rounded-3xl bg-zinc-950 border border-zinc-800 hover:border-main/60 p-6 flex flex-col justify-between gap-6 transition">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="w-12 h-12 rounded-2xl bg-main/15 text-main flex items-center justify-center shrink-0">
            <Icon size={21} />
          </div>

          <div className="flex items-center gap-1.5">
            <span className="px-2.5 py-1 rounded-lg bg-zinc-900 border border-zinc-800 text-[11px] font-bold text-main-2">
              {formato}
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-zinc-900 border border-zinc-800 text-[11px] font-medium text-zinc-400">
              {tamanho}
            </span>
          </div>
        </div>

        {categoria && (
          <p className="text-[11px] font-bold uppercase tracking-wider text-zinc-400 mt-5">
            {categoria}
          </p>
        )}
        <h2
          className={`text-lg font-extrabold text-white leading-snug ${
            categoria ? "mt-1" : "mt-5"
          }`}
        >
          {titulo}
        </h2>
        {descricao && (
          <p className="text-sm text-zinc-400 mt-2 leading-relaxed">{descricao}</p>
        )}
      </div>

      <div className="pt-2 border-t border-zinc-800/80 flex items-center justify-between gap-3">
        {atualizadoEm && (
          <span className="text-[11px] text-zinc-500">
            Atualizado em {atualizadoEm}
          </span>
        )}

        <a
          href={href}
          download
          aria-label={`Baixar ${titulo} (${formato})`}
          className="ml-auto px-4 py-2.5 rounded-xl bg-main hover:bg-main-2 text-white font-bold text-xs flex items-center gap-2 transition shrink-0"
        >
          <FaDownload size={12} />
          Baixar {formato}
        </a>
      </div>
    </article>
  );
}