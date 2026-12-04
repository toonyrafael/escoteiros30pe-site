import { format, parseISO } from "date-fns";
import { cva } from "class-variance-authority";
import { ActivityBranchTag } from "@/components/activityBranchTag";
import { textosAtividades } from "@/config/site";
import { formatPhotoCount, formatShortMonthDay } from "@/utils/Dates";
import type { Activity } from "@/utils/Activities";

const itemButton = cva(
  "w-full flex flex-wrap sm:flex-nowrap items-center gap-3.5 text-left bg-zinc-950 border border-zinc-800 hover:border-main rounded-2xl px-4 py-3 transition cursor-pointer",
  {
    variants: { past: { true: "opacity-75", false: "" } },
    defaultVariants: { past: false },
  }
);

interface ActivityListItemProps {
  activity: Activity;
  past?: boolean;
  onOpen: (id: string) => void;
}

export function ActivityListItem({ activity, past, onOpen }: ActivityListItemProps) {
  return (
    <li>
      <button type="button" onClick={() => onOpen(activity.id)} className={itemButton({ past })}>
        <span className="shrink-0 w-14 text-center">
          <b className="block text-2xl font-extrabold leading-none text-main">
            {format(parseISO(activity.date), "d")}
          </b>
          <i className="block not-italic text-[11px] font-semibold tracking-wider uppercase text-zinc-400 mt-1">
            {formatShortMonthDay(activity.date)}
          </i>
        </span>

        <span className="flex-1 min-w-0">
          <strong className="block font-semibold text-white text-sm sm:text-base wrap-anywhere">
            {activity.name}
          </strong>
          <em className="block not-italic text-xs sm:text-sm text-zinc-400 wrap-anywhere">
            {activity.location || textosAtividades.detalhes.localAConfirmar}
          </em>
          {activity.branches.length > 0 && (
            <span className="flex flex-wrap gap-1.5 mt-1.5">
              {activity.branches.map((branch) => (
                <ActivityBranchTag key={branch} branch={branch} size="sm" />
              ))}
            </span>
          )}
        </span>

        <span className="w-full sm:w-auto pl-[70px] sm:pl-0 shrink-0 text-xs text-zinc-400">
          {formatPhotoCount(activity.photos.length)}
        </span>
      </button>
    </li>
  );
}
