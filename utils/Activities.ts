import { cacheLife, cacheTag } from "next/cache";
import { randomUUID } from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { isBranchId, type BranchId } from "@/utils/Branches";

export const ACTIVITIES_TAG = "activities";

const ACTIVITIES_PATH = path.join(process.cwd(), "data", "activities.json");

export interface Activity {
  id: string;
  name: string;
  date: string;
  location: string;
  description: string;
  showDescription: boolean;
  branches: BranchId[];
  photos: string[];
}

export type NewActivity = Omit<Activity, "id" | "photos">;

function parseActivity(raw: unknown): Activity | null {
  if (typeof raw !== "object" || raw === null) return null;
  const item = raw as Record<string, unknown>;

  if (typeof item.id !== "string" || typeof item.name !== "string" || typeof item.date !== "string") {
    return null;
  }

  return {
    id: item.id,
    name: item.name,
    date: item.date,
    location: typeof item.location === "string" ? item.location : "",
    description: typeof item.description === "string" ? item.description : "",
    showDescription: item.showDescription === true,
    branches: Array.isArray(item.branches) ? item.branches.filter(isBranchId) : [],
    photos: Array.isArray(item.photos)
      ? item.photos.filter((photo): photo is string => typeof photo === "string")
      : [],
  };
}

// Leitura direta (sem cache) para as actions mesclarem antes de gravar.
export async function loadActivities(): Promise<Activity[]> {
  try {
    const saved = JSON.parse(await fs.readFile(ACTIVITIES_PATH, "utf-8")) as unknown;
    if (!Array.isArray(saved)) return [];

    return saved
      .map(parseActivity)
      .filter((activity): activity is Activity => activity !== null)
      .sort((a, b) => a.date.localeCompare(b.date) || a.id.localeCompare(b.id));
  } catch {
    return [];
  }
}

export async function readActivities(): Promise<Activity[]> {
  "use cache";
  cacheLife("days");
  cacheTag(ACTIVITIES_TAG);

  return loadActivities();
}

export async function saveActivities(activities: Activity[]) {
  await fs.mkdir(path.dirname(ACTIVITIES_PATH), { recursive: true });

  const tempPath = `${ACTIVITIES_PATH}.tmp`;
  await fs.writeFile(tempPath, JSON.stringify(activities, null, 2), "utf-8");
  await fs.rename(tempPath, ACTIVITIES_PATH);
}

export function createActivityId() {
  return randomUUID();
}

export function isValidIsoDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

export function validateNewActivity(activity: NewActivity): string | null {
  if (!activity.name) return "Informe o nome da atividade.";
  if (activity.name.length > 120) return "O nome passou de 120 caracteres.";
  if (!isValidIsoDate(activity.date)) return "Informe uma data válida.";
  if (activity.location.length > 120) return "O local passou de 120 caracteres.";
  if (activity.description.length > 2000) return "A descrição passou de 2000 caracteres.";
  return null;
}
