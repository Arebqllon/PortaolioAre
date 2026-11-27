import * as fs from "fs";
import * as path from "path";

export interface Chunk {
  id: string;
  title: string;
  section: string;
  sourceFile: string;
  content: string;
}

const INPUT_FILE = path.resolve(
  __dirname,
  "../docs/cuaderno/Curso_Completo_de_Docker_y_Kubernetes.html"
);
const OUTPUT_DIR = path.resolve(__dirname, "./index");
const OUTPUT_FILE = path.resolve(OUTPUT_DIR, "./chunks.json");

function decodeEntities(text: string): string {
  return text
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/\s+/g, " ")
    .trim();
}

function stripTags(htmlChunk: string): string {
  return decodeEntities(
    htmlChunk
      .replace(/<script[\s\S]*?<\/script>/gi, " ")
      .replace(/<style[\s\S]*?<\/style>/gi, " ")
      .replace(/<\/(p|div|li|tr|pre|code|h1|h2|h3|h4|section|article|br)>/gi, "\n")
      .replace(/<[^>]+>/g, " ")
  );
}

function splitIntoChunks(
  text: string,
  section: string,
  sourceFile: string,
  startIndex: number,
  maxChars = 900,
  overlap = 150
): Chunk[] {
  const chunks: Chunk[] = [];
  if (!text) return chunks;

  let start = 0;
  let counter = startIndex;

  while (start < text.length) {
    const end = Math.min(start + maxChars, text.length);
    const slice = text.slice(start, end).trim();
    if (slice.length > 30) {
      chunks.push({
        id: `chunk-${counter++}`,
        title: section,
        section,
        sourceFile,
        content: slice,
      });
    }
    if (end >= text.length) break;
    start = Math.max(end - overlap, start + 1);
  }

  return chunks;
}

function runIndexer(): void {
  if (!fs.existsSync(INPUT_FILE)) {
    console.error(`No se encontró el archivo HTML en: ${INPUT_FILE}`);
    process.exit(1);
  }

  const rawHtml = fs.readFileSync(INPUT_FILE, "utf8");
  const sourceFile = path.basename(INPUT_FILE);

  const headingRegex = /<(h[1-3])[^>]*>([\s\S]*?)<\/\1>/gi;
  const matches = Array.from(rawHtml.matchAll(headingRegex));

  const allChunks: Chunk[] = [];
  let chunkCounter = 1;

  if (matches.length === 0) {
    const cleaned = stripTags(rawHtml);
    allChunks.push(
      ...splitIntoChunks(cleaned, "Contenido general", sourceFile, chunkCounter)
    );
  } else {
    for (let i = 0; i < matches.length; i++) {
      const current = matches[i];
      const next = matches[i + 1];
      const sectionTitle = stripTags(current[2]) || `Sección ${i + 1}`;
      const startPos = (current.index ?? 0) + current[0].length;
      const endPos = next?.index ?? rawHtml.length;
      const bodyHtml = rawHtml.slice(startPos, endPos);
      const cleanBody = stripTags(bodyHtml);

      const created = splitIntoChunks(
        cleanBody,
        sectionTitle,
        sourceFile,
        chunkCounter
      );
      chunkCounter += created.length;
      allChunks.push(...created);
    }
  }

  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  fs.writeFileSync(OUTPUT_FILE, JSON.stringify(allChunks, null, 2), "utf8");
  console.log(`Indexación completada: ${allChunks.length} chunks guardados en ${OUTPUT_FILE}`);
}

runIndexer();
