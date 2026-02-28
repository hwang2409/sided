import { generateTasteEmbedding } from "@/lib/embeddings";
import { upsertTasteProfile, findSimilarUsers, getTasteProfile } from "@/lib/db/queries";
import type { OnboardingData } from "@/types";

export { generateVibeDescription } from "./vibe";

export async function buildTasteProfile(userId: string, data: OnboardingData) {
  let tasteVector: number[] | undefined;

  try {
    tasteVector = await generateTasteEmbedding(
      data.subcultures,
      data.creators,
      data.hashtags,
      data.sounds
    );
  } catch {
    // Embedding generation failed — save profile without vector
    console.error("Failed to generate taste embedding, saving without vector");
  }

  return upsertTasteProfile(userId, {
    ...data,
    tasteVector,
    profileSource: "onboarding",
  });
}

export async function getTopMatches(userId: string, limit = 20) {
  const profile = await getTasteProfile(userId);
  if (!profile?.tasteVector) return [];

  const result = await findSimilarUsers(userId, profile.tasteVector, limit);
  return result.rows.map((row: Record<string, unknown>) => ({
    userId: row.user_id as string,
    username: row.username as string,
    displayName: row.display_name as string,
    avatarUrl: row.avatar_url as string | null,
    subcultures: row.subcultures as string[],
    creators: row.creators as string[],
    hashtags: row.hashtags as string[],
    similarity: Math.round(Number(row.similarity) * 100),
  }));
}

