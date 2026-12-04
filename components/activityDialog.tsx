"use client";

import { useEffect, useRef } from "react";
import { FaCampground, FaTimes } from "react-icons/fa";
import { ActivityBranchTag } from "@/components/activityBranchTag";
import { ActivityPhotoGrid } from "@/components/activityPhotoGrid";
import { textosAtividades } from "@/config/site";
import { formatFullDate } from "@/utils/Dates";
import type { Activity } from "@/utils/Activities";

interface ActivityDialogProps {
  activity: Activity | null;
  onClose: () => void;
}

export function ActivityDialog({ activity, onClose }: ActivityDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const isOpen = activity !== null;
  const { detalhes } = textosAtividades;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) dialog.showModal();
    else if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="activity-dialog-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === dialogRef.current) onClose();
      }}
      className="m-auto bg-zinc-950 text-white border border-zinc-800 rounded-2xl p-0 w-[calc(100%-32px)] max-w-[640px] max-h-[calc(100vh-32px)] backdrop:bg-black/75 overflow-y-auto"
    >
      {activity && (
        <div className="p-5 sm:p-6 flex flex-col gap-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-main">
                {formatFullDate(activity.date)}
              </p>
              <h2
                id="activity-dialog-title"
                className="text-2xl sm:text-3xl font-extrabold text-white leading-tight mt-1 wrap-anywhere"
              >
                {activity.name}
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label={detalhes.fechar}
              className="w-11 h-11 shrink-0 rounded-xl border border-zinc-500 hover:bg-zinc-900 text-white flex items-center justify-center transition cursor-pointer"
            >
              <FaTimes size={15} />
            </button>
          </div>

          {activity.branches.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {activity.branches.map((branch) => (
                <ActivityBranchTag key={branch} branch={branch} />
              ))}
            </div>
          )}

          <dl>
            <dt className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
              {detalhes.local}
            </dt>
            <dd className="text-sm text-white mt-0.5 wrap-anywhere">
              {activity.location || detalhes.localAConfirmar}
            </dd>
          </dl>

          {activity.showDescription && activity.description && (
            <div className="space-y-1">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                {detalhes.sobre}
              </h3>
              <p className="text-sm text-zinc-300 whitespace-pre-wrap wrap-anywhere leading-relaxed">
                {activity.description}
              </p>
            </div>
          )}

          {activity.photos.length > 0 ? (
            <ActivityPhotoGrid photos={activity.photos} activityName={activity.name} />
          ) : (
            <div className="flex items-center gap-3 text-sm text-zinc-400 border border-dashed border-zinc-800 rounded-xl p-4">
              <FaCampground className="text-zinc-500 shrink-0" size={18} aria-hidden="true" />
              <span>{detalhes.semFotos}</span>
            </div>
          )}
        </div>
      )}
    </dialog>
  );
}
