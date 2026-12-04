import { cacheLife, cacheTag } from "next/cache";
import fs from "node:fs/promises";
import path from "node:path";
import { siteConfig } from "@/config/site";

export const SITE_SETTINGS_TAG = "site-settings";

const SETTINGS_PATH = path.join(process.cwd(), "data", "site-config.json");

export interface SiteSettings {
  nomeGrupo: string;
  lema: string;
  horarioReuniao: string;
  endereco: string;
  whatsappNumero: string;
  instagramUrl: string;
}

function getDefaultSettings(): SiteSettings {
  return {
    nomeGrupo: siteConfig.nome,
    lema: `Sempre Alerta desde ${siteConfig.fundadoEm}`,
    horarioReuniao: siteConfig.horarioAtividades,
    endereco: siteConfig.local,
    whatsappNumero: siteConfig.whatsapp.numero ?? "",
    instagramUrl: siteConfig.instagram,
  };
}

export async function readSiteSettings(): Promise<SiteSettings> {
  "use cache";
  cacheLife("days");
  cacheTag(SITE_SETTINGS_TAG);

  const settings = getDefaultSettings();

  try {
    const saved = JSON.parse(await fs.readFile(SETTINGS_PATH, "utf-8")) as Partial<
      Record<keyof SiteSettings, unknown>
    >;

    for (const key of Object.keys(settings) as (keyof SiteSettings)[]) {
      const value = saved[key];
      if (typeof value === "string" && value.trim()) settings[key] = value.trim();
    }
  } catch {
    // Arquivo ainda não existe ou JSON inválido: ficam os padrões do siteConfig.
  }

  return settings;
}

export async function writeSiteSettings(settings: SiteSettings) {
  await fs.mkdir(path.dirname(SETTINGS_PATH), { recursive: true });

  const tempPath = `${SETTINGS_PATH}.tmp`;
  await fs.writeFile(tempPath, JSON.stringify(settings, null, 2), "utf-8");
  await fs.rename(tempPath, SETTINGS_PATH);
}

export function validateSiteSettings(settings: SiteSettings): string | null {
  if (Object.values(settings).some((value) => !value)) {
    return "Preencha todos os campos.";
  }

  if (!/^55\d{10,11}$/.test(settings.whatsappNumero)) {
    return "Informe o WhatsApp só com números, com DDI 55 e DDD (12 ou 13 dígitos).";
  }

  try {
    const { protocol } = new URL(settings.instagramUrl);
    if (protocol !== "https:" && protocol !== "http:") throw new Error("protocolo");
  } catch {
    return "Informe uma URL válida do Instagram, começando com https://.";
  }

  return null;
}