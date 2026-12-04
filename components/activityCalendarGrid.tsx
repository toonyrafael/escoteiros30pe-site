import {
  eachDayOfInterval,
  endOfMonth,
  endOfWeek,
  format,
  isSameDay,
  isSameMonth,
  isSaturday,
  startOfMonth,
  startOfWeek,
} from "date-fns";
import { cva } from "class-variance-authority";
import { diasSemana, textosAtividades } from "@/config/site";
import type { Activity } from "@/utils/Activities";

const weekdayCell = cva(
  "py-2 px-1 text-center text-[11px] font-semibold tracking-wider uppercase border-r border-b border-zinc-800",
  {
    variants: {
      saturday: {
        true: "text-white shadow-[inset_0_-3px_0_var(--color-main)]",
        false: "text-zinc-400",
      },
    },
  }
);

const dayCell = cva(
  "min-h-[54px] sm:min-h-[96px] p-1 sm:p-1.5 border-r border-b border-zinc-800 flex flex-col gap-1 min-w-0",
  {
    variants: {
      tone: {
        outside: "bg-[#131315]",
        saturday: "bg-[#1D1812]",
        regular: "bg-zinc-950",
      },
    },
  }
);

const dayNumber = cva(
  "text-xs sm:text-[13px] font-semibold w-6 h-6 inline-grid place-items-center rounded-full",
  {
    variants: {
      today: { true: "bg-main text-black font-bold", false: "text-zinc-400" },
    },
  }
);

const eventButton = cva(
  "w-2.5 h-2.5 sm:w-full sm:h-auto sm:min-h-[26px] rounded-full sm:rounded-md bg-main sm:bg-[#3A2A1C] sm:hover:bg-[#573C26] text-[0px] sm:text-xs font-medium text-[#FFD2AE] sm:px-2 sm:py-1 text-left truncate transition cursor-pointer"
);

interface ActivityCalendarGridProps {
  month: Date;
  today: Date;
  activities: Activity[];
  onOpen: (id: string) => void;
}

export function ActivityCalendarGrid({ month, today, activities, onOpen }: ActivityCalendarGridProps) {
  const days = eachDayOfInterval({
    start: startOfWeek(startOfMonth(month), { weekStartsOn: 0 }),
    end: endOfWeek(endOfMonth(month), { weekStartsOn: 0 }),
  });

  return (
    <div className="grid grid-cols-7 border-t border-l border-zinc-800">
      {diasSemana.map((dia, index) => (
        <div key={dia} className={weekdayCell({ saturday: index === 6 })}>
          {dia}
        </div>
      ))}

      {days.map((day) => {
        const inMonth = isSameMonth(day, month);
        const dateKey = format(day, "yyyy-MM-dd");
        const dayActivities = inMonth ? activities.filter((item) => item.date === dateKey) : [];

        return (
          <div
            key={dateKey}
            className={dayCell({
              tone: !inMonth ? "outside" : isSaturday(day) ? "saturday" : "regular",
            })}
          >
            {inMonth && (
              <>
                <span className={dayNumber({ today: isSameDay(day, today) })}>
                  {format(day, "d")}
                </span>

                <div className="flex flex-row flex-wrap sm:flex-col gap-1 min-w-0">
                  {dayActivities.map((activity) => (
                    <button
                      key={activity.id}
                      type="button"
                      onClick={() => onOpen(activity.id)}
                      aria-label={`${textosAtividades.detalhes.abrir} ${activity.name}`}
                      title={activity.name}
                      className={eventButton()}
                    >
                      {activity.name}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        );
      })}
    </div>
  );
}
