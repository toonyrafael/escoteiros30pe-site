"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import { addMonths, format, isBefore, isSameMonth, parseISO, startOfMonth } from "date-fns";
import { ptBR } from "date-fns/locale";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { ActivityCalendarGrid } from "@/components/activityCalendarGrid";
import { ActivityDialog } from "@/components/activityDialog";
import { ActivityListItem } from "@/components/activityListItem";
import { textosAtividades } from "@/config/site";
import type { Activity } from "@/utils/Activities";

const navButton =
  "h-11 rounded-xl border border-zinc-500 hover:bg-zinc-900 text-white flex items-center justify-center transition cursor-pointer";

const subscribeNothing = () => () => {};

function useToday() {
  const key = useSyncExternalStore(
    subscribeNothing,
    () => format(new Date(), "yyyy-MM-dd"),
    () => ""
  );
  return useMemo(() => (key ? parseISO(key) : null), [key]);
}

export function ActivitiesView({ activities }: { activities: Activity[] }) {
  const today = useToday();
  const [monthOffset, setMonthOffset] = useState(0);
  const [openId, setOpenId] = useState<string | null>(null);

  if (!today) return <div aria-busy="true" className="min-h-120" />;

  const { calendario, lista } = textosAtividades;
  const month = addMonths(startOfMonth(today), monthOffset);

  const upcoming = activities.filter((item) => !isBefore(parseISO(item.date), today));
  const pastInMonth = activities
    .filter((item) => {
      const date = parseISO(item.date);
      return isBefore(date, today) && isSameMonth(date, month);
    })
    .reverse();
  const openActivity = activities.find((item) => item.id === openId) ?? null;

  return (
    <section
      aria-label="Atividades"
      className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] gap-6 items-start mt-4"
    >
      <div
        aria-label={calendario.rotulo}
        className="rounded-2xl bg-zinc-950 border border-zinc-800 p-4 sm:p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <h2 className="text-xl sm:text-2xl font-bold text-white capitalize">
            {format(month, "MMMM yyyy", { locale: ptBR })}
          </h2>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setMonthOffset((value) => value - 1)}
              aria-label={calendario.mesAnterior}
              className={`${navButton} w-11`}
            >
              <FaChevronLeft size={13} />
            </button>
            <button
              type="button"
              onClick={() => setMonthOffset(0)}
              className={`${navButton} px-4 font-semibold text-sm`}
            >
              {calendario.hoje}
            </button>
            <button
              type="button"
              onClick={() => setMonthOffset((value) => value + 1)}
              aria-label={calendario.proximoMes}
              className={`${navButton} w-11`}
            >
              <FaChevronRight size={13} />
            </button>
          </div>
        </div>

        <ActivityCalendarGrid
          month={month}
          today={today}
          activities={activities}
          onOpen={setOpenId}
        />
      </div>

      <aside className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-white">{lista.proximas}</h2>

        {upcoming.length === 0 ? (
          <p className="text-sm text-zinc-400 border border-dashed border-zinc-800 rounded-xl p-4">
            {lista.vazio}
          </p>
        ) : (
          <ul className="flex flex-col gap-2.5">
            {upcoming.map((activity) => (
              <ActivityListItem key={activity.id} activity={activity} onOpen={setOpenId} />
            ))}
          </ul>
        )}

        {pastInMonth.length > 0 && (
          <details className="pt-2">
            <summary className="cursor-pointer font-semibold text-sm text-zinc-400 hover:text-white min-h-11 flex items-center select-none transition">
              {lista.realizadasEm} {format(month, "MMMM 'de' yyyy", { locale: ptBR })} (
              {pastInMonth.length})
            </summary>
            <ul className="flex flex-col gap-2.5 mt-2">
              {pastInMonth.map((activity) => (
                <ActivityListItem key={activity.id} activity={activity} past onOpen={setOpenId} />
              ))}
            </ul>
          </details>
        )}
      </aside>

      <ActivityDialog activity={openActivity} onClose={() => setOpenId(null)} />
    </section>
  );
}
