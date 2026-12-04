import { randomUUID } from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { MAX_PHOTOS, MAX_PHOTO_BYTES } from "@/utils/PhotoLimits";

export const UPLOADS_DIR = path.join(process.cwd(), "public", "uploads");
export const PHOTO_URL_PREFIX = "/uploads/";

// Descobre o tipo pelo conteúdo do arquivo, não pelo nome nem pelo tipo que o navegador informou.
function detectExtension(bytes: Uint8Array): ".jpg" | ".png" | ".webp" | null {
  const startsWith = (...sig: number[]) => sig.every((byte, i) => bytes[i] === byte);

  if (startsWith(0xff, 0xd8, 0xff)) return ".jpg";
  if (startsWith(0x89, 0x50, 0x4e, 0x47)) return ".png";
  if (startsWith(0x52, 0x49, 0x46, 0x46) && bytes[8] === 0x57 && bytes[9] === 0x45) return ".webp";
  return null;
}

export type SavePhotosResult = { urls: string[]; error?: undefined } | { error: string; urls?: undefined };

export async function savePhotos(files: File[]): Promise<SavePhotosResult> {
  if (files.length > MAX_PHOTOS) {
    return { error: `Envie no máximo ${MAX_PHOTOS} fotos por atividade.` };
  }

  const prepared: { name: string; bytes: Uint8Array }[] = [];

  for (const file of files) {
    if (file.size > MAX_PHOTO_BYTES) {
      return { error: `"${file.name}" passa de ${MAX_PHOTO_BYTES / 1024 / 1024} MB.` };
    }

    const bytes = new Uint8Array(await file.arrayBuffer());
    const extension = detectExtension(bytes);
    if (!extension) {
      return { error: `"${file.name}" não é uma imagem JPG, PNG ou WebP.` };
    }

    prepared.push({ name: `${randomUUID()}${extension}`, bytes });
  }

  await fs.mkdir(UPLOADS_DIR, { recursive: true });
  for (const item of prepared) {
    await fs.writeFile(path.join(UPLOADS_DIR, item.name), item.bytes);
  }

  return { urls: prepared.map((item) => `${PHOTO_URL_PREFIX}${item.name}`) };
}

export async function deletePhotos(urls: string[]) {
  for (const url of urls) {
    // basename impede sair da pasta de uploads, mesmo que o JSON seja alterado à mão.
    const name = path.basename(url);
    await fs.unlink(path.join(UPLOADS_DIR, name)).catch(() => undefined);
  }
}
