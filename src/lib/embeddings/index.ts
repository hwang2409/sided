import OpenAI from "openai";

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function generateTasteEmbedding(
  subcultures: string[],
  creators: string[],
  hashtags: string[],
  sounds: string[]
): Promise<number[]> {
  const text = [
    `TikTok subcultures: ${subcultures.join(", ")}`,
    `Favorite creators: ${creators.join(", ")}`,
    `Hashtags: ${hashtags.map((h) => `#${h}`).join(", ")}`,
    sounds.length > 0 ? `Sounds: ${sounds.join(", ")}` : "",
  ]
    .filter(Boolean)
    .join(". ");

  const response = await openai.embeddings.create({
    model: "text-embedding-3-small",
    input: text,
  });

  return response.data[0].embedding;
}

export function cosineSimilarity(a: number[], b: number[]): number {
  let dot = 0;
  let normA = 0;
  let normB = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    normA += a[i] * a[i];
    normB += b[i] * b[i];
  }
  return dot / (Math.sqrt(normA) * Math.sqrt(normB));
}
