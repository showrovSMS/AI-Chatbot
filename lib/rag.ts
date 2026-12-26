import { PrismaClient } from "@prisma/client";
import OpenAI from "openai";
import { randomUUID } from "crypto";

export const db = new PrismaClient();
export const ai = () => new OpenAI({ apiKey: process.env.GEMINI_API_KEY, baseURL: "https://generativelanguage.googleapis.com/v1beta/openai/" });

async function embed(input: string[]) {
  const r = await ai().embeddings.create({ model: "gemini-embedding-001", input, dimensions: 1536, encoding_format: "float" });
  return r.data.map((d) => `[${d.embedding.join(",")}]`);
}

export function chunk(text: string, size = 1200, overlap = 200) {
  const out: string[] = [];
  const t = text.replace(/[ \t]+/g, " ").trim();
  for (let i = 0; i < t.length; i += size - overlap) {
    out.push(t.slice(i, i + size));
    if (i + size >= t.length) break;
  }
  return out;
}

export async function ingest(chatbotId: string, title: string, text: string) {
  const source = await db.knowledgeSource.create({ data: { chatbotId, title } });
  try {
    const parts = chunk(text);
    if (!parts.length) throw new Error("No text to index");
    const vectors: string[] = [];
    for (let i = 0; i < parts.length; i += 100) vectors.push(...(await embed(parts.slice(i, i + 100))));
    await db.$transaction([
      ...parts.map((p, i) => db.$executeRaw`INSERT INTO "KnowledgeChunk" (id, "sourceId", content, embedding)
        VALUES (${randomUUID()}, ${source.id}, ${p}, ${vectors[i]}::vector)`),
      db.knowledgeSource.update({ where: { id: source.id }, data: { status: "indexed" } }),
    ]);
  } catch (e) {
    await db.knowledgeSource.update({ where: { id: source.id }, data: { status: "failed", error: String(e) } });
    throw e;
  }
}

// Filtering by chatbotId keeps each client's knowledge isolated.
export async function retrieve(chatbotId: string, question: string) {
  const [v] = await embed([question]);
  return db.$queryRaw<{ content: string }[]>`SELECT c.content FROM "KnowledgeChunk" c
    JOIN "KnowledgeSource" s ON s.id = c."sourceId"
    WHERE s."chatbotId" = ${chatbotId} AND s.status = 'indexed'
    ORDER BY c.embedding <=> ${v}::vector LIMIT 5`;
}
