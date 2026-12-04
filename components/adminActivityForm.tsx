"use client";

import { useActionState, useState } from "react";
import { FaPlus } from "react-icons/fa";
import { createActivityAction } from "@/app/admin/activityActions";
import { ActionFeedback, type ActionState } from "@/components/actionFeedback";
import { AdminActivityAssistant } from "@/components/adminActivityAssistant";
import { AdminBranchOption } from "@/components/adminBranchOption";
import { AdminButton } from "@/components/adminButton";
import { AdminField, labelStyles } from "@/components/adminField";
import { AdminOmnichat } from "@/components/adminOmnichat";
import { AdminTextarea } from "@/components/adminTextarea";
import { BRANCH_IDS, getBranchName, type BranchId } from "@/utils/Branches";
import { MAX_PHOTOS } from "@/utils/PhotoLimits";

interface FormValues {
  name: string;
  date: string;
  location: string;
  description: string;
  showDescription: boolean;
  branches: BranchId[];
}

const emptyValues: FormValues = {
  name: "",
  date: "",
  location: "",
  description: "",
  showDescription: true,
  branches: [],
};

type ActivityDraft = Pick<FormValues, "name" | "date" | "location" | "description" | "branches">;

type ChangeEvent = { target: { value: string; checked?: boolean } };

export function AdminActivityForm() {
  const [values, setValues] = useState<FormValues>(emptyValues);

  async function submit(prevState: ActionState, formData: FormData) {
    const result = await createActivityAction(prevState, formData);
    if (result?.success) setValues(emptyValues);
    return result;
  }

  const [state, formAction, pending] = useActionState(submit, null);

  function applyDraft(draft: ActivityDraft) {
    setValues((current) => ({
      ...current,
      name: draft.name || current.name,
      date: draft.date || current.date,
      location: draft.location || current.location,
      description: draft.description || current.description,
      branches: draft.branches.length > 0 ? draft.branches : current.branches,
    }));
  }

  function toggleBranch(branch: BranchId) {
    setValues((current) => ({
      ...current,
      branches: current.branches.includes(branch)
        ? current.branches.filter((item) => item !== branch)
        : [...current.branches, branch],
    }));
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-start">
      <div className="space-y-4 min-w-0">
        <AdminActivityAssistant onDraft={applyDraft} />

        <form
          action={formAction}
          className="bg-zinc-950 border border-zinc-800 rounded-xl p-4 space-y-4"
        >
          <h3 className="text-base font-bold text-white">Nova atividade</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <AdminField
              label="Nome"
              name="name"
              required
              maxLength={120}
              value={values.name}
              onChange={(event: ChangeEvent) => setValues({ ...values, name: event.target.value })}
            />
            <AdminField
              label="Data"
              name="date"
              type="date"
              required
              value={values.date}
              onChange={(event: ChangeEvent) => setValues({ ...values, date: event.target.value })}
            />
          </div>

          <AdminField
            label="Local"
            name="location"
            maxLength={120}
            value={values.location}
            onChange={(event: ChangeEvent) => setValues({ ...values, location: event.target.value })}
          />

          <AdminTextarea
            label="Descrição"
            name="description"
            maxLength={2000}
            value={values.description}
            onChange={(event: ChangeEvent) =>
              setValues({ ...values, description: event.target.value })
            }
          />

          <label className="flex items-center gap-2.5 text-sm text-zinc-300 cursor-pointer">
            <input
              type="checkbox"
              name="showDescription"
              checked={values.showDescription}
              onChange={(event: ChangeEvent) =>
                setValues({ ...values, showDescription: event.target.checked === true })
              }
              className="w-4 h-4 accent-main"
            />
            Mostrar a descrição para os visitantes
          </label>

          <fieldset>
            <legend className={labelStyles}>Ramos participantes</legend>
            <div className="flex flex-wrap gap-2">
              {BRANCH_IDS.map((branch) => (
                <AdminBranchOption
                  key={branch}
                  name="branches"
                  value={branch}
                  label={getBranchName(branch)}
                  selected={values.branches.includes(branch)}
                  onToggle={() => toggleBranch(branch)}
                />
              ))}
            </div>
          </fieldset>

          <AdminField
            label="Fotos (opcional)"
            name="photos"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            multiple
            hint={`Até ${MAX_PHOTOS} fotos JPG, PNG ou WebP.`}
          />

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-3 border-t border-zinc-800">
            <ActionFeedback state={state} />

            <AdminButton type="submit" disabled={pending}>
              <FaPlus aria-hidden="true" />
              {pending ? "Publicando..." : "Publicar atividade"}
            </AdminButton>
          </div>
        </form>
      </div>

      <AdminOmnichat
        activity={{
          name: values.name,
          date: values.date,
          location: values.location,
          details: values.description,
          branches: values.branches.map((branch) => getBranchName(branch)),
        }}
      />
    </div>
  );
}