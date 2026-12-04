"use server";

import { revalidatePath, updateTag } from "next/cache";
import { getAdminSession } from "@/utils/Admin";
import {
  ACTIVITIES_TAG,
  createActivityId,
  loadActivities,
  saveActivities,
  validateNewActivity,
  type NewActivity,
} from "@/utils/Activities";
import { isBranchId } from "@/utils/Branches";
import { GroqError, draftActivityWithGroq, type ActivityDraft } from "@/utils/AiProviders";
import { deletePhotos, savePhotos } from "@/utils/Photos";
import type { ActionState } from "@/components/actionFeedback";

export type DraftResult =
  | { draft: ActivityDraft; error?: undefined }
  | { error: string; draft?: undefined };

function refreshActivities() {
  updateTag(ACTIVITIES_TAG);
  revalidatePath("/atividades");
  revalidatePath("/admin");
}

export async function createActivityAction(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const session = await getAdminSession();
  if (!session.authorized) return { error: "Não autorizado." };

  const text = (name: string) => String(formData.get(name) ?? "").trim();

  const activity: NewActivity = {
    name: text("name"),
    date: text("date"),
    location: text("location"),
    description: text("description"),
    showDescription: formData.get("showDescription") === "on",
    branches: formData.getAll("branches").map(String).filter(isBranchId),
  };

  const validationError = validateNewActivity(activity);
  if (validationError) return { error: validationError };

  const files = formData
    .getAll("photos")
    .filter((value): value is File => value instanceof File && value.size > 0);

  const saved = await savePhotos(files);
  if (saved.error !== undefined) return { error: saved.error };

  try {
    const activities = await loadActivities();
    activities.push({ ...activity, id: createActivityId(), photos: saved.urls });
    await saveActivities(activities);
  } catch {
    await deletePhotos(saved.urls);
    return { error: "Falha ao gravar data/activities.json no servidor." };
  }

  refreshActivities();
  return { success: `Atividade "${activity.name}" publicada no site.` };
}

export async function deleteActivityAction(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const session = await getAdminSession();
  if (!session.authorized) return { error: "Não autorizado." };

  const id = String(formData.get("id") ?? "");

  try {
    const activities = await loadActivities();
    const target = activities.find((item) => item.id === id);
    if (!target) return { error: "Atividade não encontrada." };

    await saveActivities(activities.filter((item) => item.id !== id));
    await deletePhotos(target.photos);
  } catch {
    return { error: "Não foi possível remover a atividade." };
  }

  refreshActivities();
  return { success: "Atividade removida." };
}

export async function draftActivityAction(text: string): Promise<DraftResult> {
  const session = await getAdminSession();
  if (!session.authorized) return { error: "Não autorizado." };

  const prompt = String(text ?? "").trim();
  if (!prompt) return { error: "Escreva uma descrição da atividade." };
  if (prompt.length > 2000) return { error: "O texto passou de 2000 caracteres." };

  try {
    return { draft: await draftActivityWithGroq(prompt) };
  } catch (err) {
    if (err instanceof GroqError) return { error: err.message };
    console.error("Erro ao chamar a Groq:", err);
    return { error: "Não foi possível falar com a IA agora." };
  }
}
