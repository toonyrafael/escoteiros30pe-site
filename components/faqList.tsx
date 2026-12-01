"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { FaChevronDown, FaQuestionCircle } from "react-icons/fa";

export interface FaqItemData {
  pergunta: string;
  resposta: string;
}

export function FaqList({ items }: { items: FaqItemData[] }) {
  const baseId = useId();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="rounded-3xl bg-zinc-950 border border-zinc-800 p-6 sm:p-7 space-y-4">
      <div className="flex items-center gap-2">
        <FaQuestionCircle className="text-main shrink-0" size={17} />
        <h3 className="text-lg font-extrabold text-white">
          Dúvidas frequentes (FAQ)
        </h3>
      </div>

      <div className="divide-y divide-zinc-800">
        {items.map((item, index) => {
          const open = openIndex === index;
          const buttonId = `${baseId}-btn-${index}`;
          const panelId = `${baseId}-panel-${index}`;
          return (
            <div key={item.pergunta} className="py-3.5 first:pt-1 last:pb-1">
              <button
                id={buttonId}
                type="button"
                onClick={() => setOpenIndex(open ? null : index)}
                aria-expanded={open}
                aria-controls={panelId}
                className="w-full flex items-center justify-between gap-3 text-left cursor-pointer group"
              >
                <span className="text-sm font-bold text-white group-hover:text-main-2 transition">
                  {item.pergunta}
                </span>
                <FaChevronDown
                  size={12}
                  className={`text-main shrink-0 transition-transform duration-200 ${
                    open ? "rotate-180" : ""
                  }`}
                />
              </button>

              <p
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                hidden={!open}
                className="mt-2 text-xs sm:text-sm text-zinc-400 leading-relaxed"
              >
                {item.resposta}
              </p>
            </div>
          );
        })}
      </div>

      <div className="pt-2 border-t border-zinc-800/80">
        <Link
          href="/grupo"
          className="text-xs font-bold uppercase tracking-wider text-main-2 hover:text-main transition"
        >
          Conheça mais sobre o 30º GEMAPE →
        </Link>
      </div>
    </div>
  );
}