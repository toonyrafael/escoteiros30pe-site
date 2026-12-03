/* 
  Grava título, descrição e categoria dentro do próprio arquivo (PDF ou PNG).
  Uso:
    bun scripts/set-download-meta.mjs public/downloads/ficha.pdf \
      --titulo "Ficha de Pré-Inscrição" \
      --descricao "Formulário cadastral para novos membros." \
      --categoria "Inscrição e Autorizações"

  PDF -> Title, Subject (descrição) e Keywords (categoria)
  PNG -> textos "Title", "Description" e "Category"
*/
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { parseArgs } from "node:util";
import { PDFDocument } from "pdf-lib";

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    titulo: { type: "string" },
    descricao: { type: "string" },
    categoria: { type: "string" },
  },
});

const [file] = positionals;
if (!file || (!values.titulo && !values.descricao && !values.categoria)) {
  console.error(
    'Uso: set-download-meta.mjs <arquivo> [--titulo "..."] [--descricao "..."] [--categoria "..."]'
  );
  process.exit(1);
}

const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

const crcTable = Array.from({ length: 256 }, (_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});

function crc32(buf) {
  let c = 0xffffffff;
  for (const byte of buf) c = crcTable[(c ^ byte) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const length = Buffer.alloc(4);
  length.writeUInt32BE(data.length);
  const typeBuf = Buffer.from(type, "latin1");
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])));
  return Buffer.concat([length, typeBuf, data, crc]);
}

function textChunk(keyword, text) {
  return chunk(
    "iTXt",
    Buffer.concat([Buffer.from(keyword, "latin1"), Buffer.alloc(5), Buffer.from(text, "utf8")])
  );
}

function setPngText(buffer, texts) {
  if (!buffer.subarray(0, 8).equals(PNG_SIGNATURE)) throw new Error("Não é um PNG válido.");

  const replaced = new Set(Object.keys(texts).map((k) => k.toLowerCase()));
  const parts = [PNG_SIGNATURE];
  let offset = 8;

  while (offset < buffer.length) {
    const length = buffer.readUInt32BE(offset);
    const type = buffer.toString("latin1", offset + 4, offset + 8);
    const raw = buffer.subarray(offset, offset + 12 + length);
    const data = buffer.subarray(offset + 8, offset + 8 + length);

    if (["tEXt", "iTXt", "zTXt"].includes(type)) {
      const keyword = data.toString("latin1", 0, data.indexOf(0)).toLowerCase();
      if (replaced.has(keyword)) {
        offset += 12 + length;
        continue;
      }
    }

    if (type === "IEND") {
      for (const [key, value] of Object.entries(texts)) parts.push(textChunk(key, value));
    }
    parts.push(raw);
    offset += 12 + length;
  }

  return Buffer.concat(parts);
}

const ext = path.extname(file).toLowerCase();
const buffer = await readFile(file);

if (ext === ".pdf") {
  const pdf = await PDFDocument.load(buffer, { updateMetadata: false });
  if (values.titulo) pdf.setTitle(values.titulo);
  if (values.descricao) pdf.setSubject(values.descricao);
  if (values.categoria) pdf.setKeywords([values.categoria]);
  pdf.setModificationDate(new Date());
  await writeFile(file, await pdf.save());
} else if (ext === ".png") {
  const texts = {};
  if (values.titulo) texts.Title = values.titulo;
  if (values.descricao) texts.Description = values.descricao;
  if (values.categoria) texts.Category = values.categoria;
  await writeFile(file, setPngText(buffer, texts));
} else {
  console.error("Formato não suportado. Use PDF ou PNG.");
  process.exit(1);
}

console.log(`Metadados gravados em ${file}`);