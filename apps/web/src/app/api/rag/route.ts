import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export interface RagChunk {
  id: string;
  title: string;
  section: string;
  sourceFile: string;
  content: string;
}

function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams.get("q")?.trim() ?? "";
  const indexPath = path.resolve(process.cwd(), "../../rag/index/chunks.json");

  if (!fs.existsSync(indexPath)) {
    return NextResponse.json(
      { error: "No se encontró rag/index/chunks.json. Ejecuta primero npm run index en rag/." },
      { status: 404 }
    );
  }

  const chunks = JSON.parse(fs.readFileSync(indexPath, "utf8")) as RagChunk[];

  if (!q) {
    return NextResponse.json({ totalChunks: chunks.length, results: chunks.slice(0, 5) });
  }

  const tokens = normalize(q)
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((t) => t.length > 2);

  const results = chunks
    .map((chunk) => {
      const sec = normalize(chunk.section);
      const body = normalize(chunk.content);
      let score = 0;
      for (const token of tokens) {
        if (sec.includes(token)) score += 3;
        const count = body.split(token).length - 1;
        if (count > 0) score += count;
      }
      return { chunk, score };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 5)
    .map((item) => ({ ...item.chunk, score: item.score }));

  return NextResponse.json({ query: q, totalChunks: chunks.length, results });
}