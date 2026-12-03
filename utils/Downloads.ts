import type { Stats } from "node:fs";
import { readdir, readFile, stat } from "node:fs/promises";
import path from "node:path";
import { inflateSync } from "node:zlib";
import { PDFDocument } from "pdf-lib";
import { siteConfig } from "@/config/site";
import type { DocumentCardData } from "@/components/documentCard";

interface EmbeddedMeta {
  titulo?: string;
  descricao?: string;
  categoria?: string;
  modificadoEm?: Date;
}

const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

const clean = (value?: string | null) =>
  value?.replace(/\0/g, "").trim() || undefined;

async function readPdfMeta(buffer: Buffer): Promise<EmbeddedMeta> {
  try {
    const pdf = await PDFDocument.load(buffer, {
      updateMetadata: false,
      ignoreEncryption: true,
    });
    return {
      titulo: clean(pdf.getTitle()),
      descricao: clean(pdf.getSubject()),
      categoria: clean(pdf.getKeywords()),
      modificadoEm: pdf.getModificationDate(),
    };
  } catch {
    return {};
  }
}

function readPngMeta(buffer: Buffer): EmbeddedMeta {
  const texts = new Map<string, string>();
  if (buffer.length < 8 || !buffer.subarray(0, 8).equals(PNG_SIGNATURE)) return {};

  try {
    let offset = 8;
    while (offset + 12 <= buffer.length) {
      const length = buffer.readUInt32BE(offset);
      const type = buffer.toString("latin1", offset + 4, offset + 8);
      const data = buffer.subarray(offset + 8, offset + 8 + length);

      if (type === "tEXt") {
        const sep = data.indexOf(0);
        if (sep > 0) {
          texts.set(
            data.toString("latin1", 0, sep).toLowerCase(),
            data.toString("latin1", sep + 1)
          );
        }
      } else if (type === "iTXt") {
        const sep = data.indexOf(0);
        if (sep > 0) {
          const compressed = data[sep + 1] === 1;
          let pos = data.indexOf(0, sep + 3) + 1;
          pos = data.indexOf(0, pos) + 1;
          if (pos > 0) {
            const raw = data.subarray(pos);
            const text = (compressed ? inflateSync(raw) : raw).toString("utf8");
            texts.set(data.toString("latin1", 0, sep).toLowerCase(), text);
          }
        }
      }

      if (type === "IEND") break;
      offset += 12 + length;
    }
  } catch {
    return {};
  }

  return {
    titulo: clean(texts.get("title")),
    descricao: clean(texts.get("description")),
    categoria: clean(texts.get("category")),
  };
}

const metaCache = new Map<string, { mtimeMs: number; size: number; meta: EmbeddedMeta }>();

async function getEmbeddedMeta(filePath: string, ext: string, info: Stats) {
  if (ext !== ".pdf" && ext !== ".png") return {};

  const cached = metaCache.get(filePath);
  if (cached && cached.mtimeMs === info.mtimeMs && cached.size === info.size) {
    return cached.meta;
  }

  const buffer = await readFile(filePath);
  const meta = ext === ".pdf" ? await readPdfMeta(buffer) : readPngMeta(buffer);
  metaCache.set(filePath, { mtimeMs: info.mtimeMs, size: info.size, meta });
  return meta;
}

function humanize(fileName: string) {
  const base = path.parse(fileName).name.replace(/[-_]+/g, " ").trim();
  return base.charAt(0).toUpperCase() + base.slice(1);
}

function formatSize(bytes: number) {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / 1024 / 1024).toLocaleString("pt-BR", { maximumFractionDigits: 1 })} MB`;
}

function formatMonthYear(date: Date) {
  return new Intl.DateTimeFormat("pt-BR", {
    month: "long",
    year: "numeric",
    timeZone: "America/Recife",
  }).format(date);
}

export async function scanDownloads(
  dir: string,
  publicPath: string
): Promise<DocumentCardData[]> {
  let entries;
  try {
    entries = await readdir(dir, { withFileTypes: true });
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") {
      console.warn(`[downloads] pasta não encontrada: ${dir}`);
      return [];
    }
    throw error;
  }

  const files = entries.filter((e) => e.isFile() && !e.name.startsWith("."));

  const cards = await Promise.all(
    files.map(async (entry): Promise<DocumentCardData> => {
      const filePath = path.join(dir, entry.name);
      const ext = path.extname(entry.name).toLowerCase();
      const info = await stat(filePath);
      const meta = await getEmbeddedMeta(filePath, ext, info);

      return {
        arquivo: entry.name,
        href: `${publicPath}/${encodeURIComponent(entry.name)}`,
        titulo: meta.titulo ?? humanize(entry.name),
        formato: ext.slice(1).toUpperCase(),
        tamanho: formatSize(info.size),
        atualizadoEm: meta.modificadoEm ? formatMonthYear(meta.modificadoEm) : undefined,
        descricao: meta.descricao,
        categoria: meta.categoria,
      };
    })
  );

  return cards.sort((a, b) => a.titulo.localeCompare(b.titulo, "pt-BR"));
}

export async function getDownloads(): Promise<DocumentCardData[]> {
  const folder = siteConfig.downloads.pasta;
  return scanDownloads(path.join(process.cwd(), "public", folder), `/${folder}`);
}