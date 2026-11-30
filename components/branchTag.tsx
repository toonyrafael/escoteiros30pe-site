import Link from "next/link";
import { BranchColor, type BranchVariant } from "@/components/branchColor";

export interface BranchTagData {
  ramo: BranchVariant;
  nome: string;
  idade: string;
  texto: string;
  href?: string;
}

export function BranchTag({ data }: { data: BranchTagData }) {
  const { ramo, nome, idade, texto, href = "/quero-ser-escoteiro" } = data;

  return (
    <Link
      href={href}
      aria-label={`Ramo ${nome} (${idade})`}
      className="group grid md:grid-cols-12 rounded-2xl overflow-hidden bg-zinc-950 border border-zinc-800 hover:border-main transition-all duration-200 hover:scale-[1.01]"
    >
      <BranchColor
        ramo={ramo}
        className="md:col-span-3 p-5 flex md:flex-col justify-between md:justify-center gap-1"
      >
        <span className="text-2xl font-extrabold">{nome}</span>
        <span className="text-sm font-semibold opacity-90">{idade}</span>
      </BranchColor>

      <div className="md:col-span-9 p-5 flex items-center justify-between gap-4">
        <p className="text-zinc-300 leading-relaxed">{texto}</p>
        <span
          aria-hidden="true"
          className="text-zinc-500 group-hover:text-main group-hover:translate-x-1 transition-all text-base font-bold shrink-0"
        >
          →
        </span>
      </div>
    </Link>
  );
}