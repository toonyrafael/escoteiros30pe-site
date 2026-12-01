"use client";

import { FaHandsHelping } from "react-icons/fa";
import { useVisit } from "@/components/visitContext";

export function VolunteerBanner() {
  const { chooseVolunteer } = useVisit();

  return (
    <div className="mt-6 rounded-3xl bg-zinc-950 border border-zinc-800 p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
      <div className="flex items-start gap-4 max-w-2xl">
        <div className="p-3.5 rounded-2xl bg-main/15 text-main shrink-0">
          <FaHandsHelping size={24} />
        </div>
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-main">
            Maiores de 21 anos
          </span>
          <h3 className="text-xl font-bold text-white mt-1">
            Quero ser Adulto Voluntário (Escotista ou Dirigente)
          </h3>
          <p className="text-sm text-zinc-400 mt-1.5 leading-relaxed">
            Não é preciso ter sido escoteiro na infância. A UEB oferece formação
            completa para adultos que queiram apoiar os jovens ou a gestão do
            grupo.
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={chooseVolunteer}
        className="w-full md:w-auto px-6 py-3.5 rounded-xl bg-main hover:bg-main-2 text-white font-bold text-sm transition cursor-pointer shrink-0"
      >
        Quero ser voluntário
      </button>
    </div>
  );
}