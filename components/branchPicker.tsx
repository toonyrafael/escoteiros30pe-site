"use client";

import { branchColor } from "@/components/branchColor";
import type { BranchVariant } from "@/components/branchColor";
import { useVisit } from "@/components/visitContext";

export interface BranchPickerItem {
  ramo: BranchVariant;
  nome: string;
  idade: string;
  resumo: string;
}

export function BranchPicker({ items }: { items: BranchPickerItem[] }) {
  const { chooseBranch } = useVisit();

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {items.map((item) => (
        <button
          key={item.ramo}
          type="button"
          onClick={() => chooseBranch(item.ramo)}
          className={`${branchColor({ ramo: item.ramo })} text-left rounded-3xl p-6 flex flex-col justify-between min-h-52.5 transition-transform duration-300 hover:scale-[1.03] cursor-pointer shadow-lg`}
        >
          <div>
            <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-current/15">
              {item.idade}
            </span>
            <h3 className="text-2xl font-extrabold mt-3">{item.nome}</h3>
            <p className="text-sm mt-2 opacity-90 leading-relaxed">
              {item.resumo}
            </p>
          </div>
          <span className="text-xs font-bold uppercase tracking-wider mt-5 opacity-90">
            Selecionar este Ramo →
          </span>
        </button>
      ))}
    </div>
  );
}