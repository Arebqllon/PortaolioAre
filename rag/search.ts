import * as fs from "fs";
import * as path from "path";
import type { Chunk } from "./indexer";

const INDEX_FILE = path.resolve(__dirname, "./index/chunks.json");

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 2);
}

function scoreChunk(chunk: Chunk, queryTokens: string[]): number {
  const contentNorm = chunk.content
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
  const sectionNorm = chunk.section
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

  let score = 0;
  for (const token of queryTokens) {
    const inSection = sectionNorm.includes(token);
    const matches = contentNorm.split(token).length - 1;
    if (inSection) score += 3;
    if (matches > 0) score += matches;
  }
  return score;
}

function runSearch(): void {
  const query = process.argv.slice(2).join(" ").trim();
  if (!query) {
    console.error('Uso: npm run search -- "volúmenes nombrados y bind mounts en Docker"');
    process.exit(1);
  }

  if (!fs.existsSync(INDEX_FILE)) {
    console.error("Primero debes generar el índice con: npm run index");
    process.exit(1);
  }

  const chunks = JSON.parse(fs.readFileSync(INDEX_FILE, "utf8")) as Chunk[];
  const queryTokens = tokenize(query);

  const ranked = chunks
    .map((chunk) => ({ chunk, score: scoreChunk(chunk, queryTokens) }))
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  if (ranked.length === 0) {
    console.log("No se encontraron fragmentos relevantes para esa consulta en el cuaderno.");
    return;
  }

  for (const { chunk, score } of ranked) {
    console.log("\n--------------------------------------------------");
    console.log(`Sección: ${chunk.section}`);
    console.log(`Archivo: ${chunk.sourceFile} | Relevancia: ${score}`);
    console.log(`Fragmento: ${chunk.content.slice(0, 350)}...`);
  }
  console.log("\n--------------------------------------------------");
}

runSearch();
