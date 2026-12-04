"use client";

import { useActionState } from "react";
import { FaTrashAlt } from "react-icons/fa";
import { deleteActivityAction } from "@/app/admin/activityActions";
import { ActionFeedback } from "@/components/actionFeedback";
import { ActivityBranchTag } from "@/components/activityBranchTag";
import { AdminButton } from "@/components/adminButton";
import { formatFullDate, formatPhotoCount } from "@/utils/Dates";
import type { Activity } from "@/utils/Activities";

export function AdminActivityRow({ activity }: { activity: Activity }) {
  const [state, formAction, pending] = useActionState(deleteActivityAction, null);

  return (
    <li className="flex flex-col gap-3 p-4 rounded-xl bg-black-2 border border-zinc-800">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-[11px] font-bold uppercase tracking-wider text-main">
            {formatFullDate(activity.date)}
          </p>
          <p className="text-sm font-semibold text-white wrap-anywhere">{activity.name}</p>
          <p className="text-xs text-zinc-500">{formatPhotoCount(activity.photos.length)}</p>
          {activity.branches.length > 0 && (
            <span className="flex flex-wrap gap-1.5 mt-1.5">
              {activity.branches.map((branch) => (
                <ActivityBranchTag key={branch} branch={branch} size="sm" />
              ))}
            </span>
          )}
        </div>

        <form action={formAction}>
          <input type="hidden" name="id" value={activity.id} />
          <AdminButton
            type="submit"
            variant="danger"
            size="sm"
            disabled={pending}
            aria-label={`Remover ${activity.name}`}
          >
            <FaTrashAlt aria-hidden="true" />
            {pending ? "Removendo..." : "Remover"}
          </AdminButton>
        </form>
      </div>

      <ActionFeedback state={state} />
    </li>
  );
}
