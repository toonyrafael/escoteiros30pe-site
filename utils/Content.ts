import { cacheLife, cacheTag } from "next/cache";
import fs from "node:fs/promises";
import path from "node:path";

export const SITE_CONTENT_TAG = "site-content";

const CONTENT_PATH = path.join(process.cwd(), "data", "site-content.json");

export type ContentOverrides = Record<string, string>;

export async function loadContentFile(): Promise<ContentOverrides> {
  try {
    const saved = JSON.parse(await fs.readFile(CONTENT_PATH, "utf-8")) as Record<string, unknown>;

    return Object.fromEntries(
      Object.entries(saved).filter(
        (entry): entry is [string, string] =>
          typeof entry[1] === "string" && entry[1].trim() !== ""
      )
    );
  } catch {
    return {};
  }
}

export async function readContentOverrides(): Promise<ContentOverrides> {
  "use cache";
  cacheLife("days");
  cacheTag(SITE_CONTENT_TAG);

  return loadContentFile();
}

export async function getText(key: string, fallback: string): Promise<string> {
  const overrides = await readContentOverrides();
  return overrides[key] ?? fallback;
}

export async function getTexts<T extends Record<string, string>>(prefix: string, defaults: T) {
  const overrides = await readContentOverrides();

  return Object.fromEntries(
    Object.entries(defaults).map(([name, text]) => [name, overrides[`${prefix}.${name}`] ?? text])
  ) as Record<keyof T, string>;
}

export async function writeContentOverrides(overrides: ContentOverrides) {
  await fs.mkdir(path.dirname(CONTENT_PATH), { recursive: true });

  const tempPath = `${CONTENT_PATH}.tmp`;
  await fs.writeFile(tempPath, JSON.stringify(overrides, null, 2), "utf-8");
  await fs.rename(tempPath, CONTENT_PATH);
}