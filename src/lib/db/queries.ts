import { db } from "./index";
import {
  users,
  tasteProfiles,
  friendships,
  matches,
  dataUploads,
  reactions,
} from "./schema";
import { eq, or, and, desc, sql } from "drizzle-orm";
import type { OnboardingData, ProfileSource } from "@/types";

// ── Users ──────────────────────────────────────────────

export async function getUserById(id: string) {
  const [user] = await db.select().from(users).where(eq(users.id, id)).limit(1);
  return user ?? null;
}

export async function getUserByEmail(email: string) {
  const [user] = await db
    .select()
    .from(users)
    .where(eq(users.email, email))
    .limit(1);
  return user ?? null;
}

export async function getUserByUsername(username: string) {
  const [user] = await db
    .select()
    .from(users)
    .where(eq(users.username, username))
    .limit(1);
  return user ?? null;
}

export async function createUser(data: {
  email: string;
  hashedPassword: string;
  username: string;
  displayName?: string;
}) {
  const [user] = await db
    .insert(users)
    .values(data)
    .returning();
  return user;
}

export async function updateUser(
  id: string,
  data: Partial<{
    username: string;
    displayName: string;
    avatarUrl: string;
    bio: string;
    onboardingCompleted: Date;
  }>
) {
  const [user] = await db
    .update(users)
    .set({ ...data, updatedAt: new Date() })
    .where(eq(users.id, id))
    .returning();
  return user;
}

// ── Taste Profiles ─────────────────────────────────────

export async function getTasteProfile(userId: string) {
  const [profile] = await db
    .select()
    .from(tasteProfiles)
    .where(eq(tasteProfiles.userId, userId))
    .limit(1);
  return profile ?? null;
}

export async function upsertTasteProfile(
  userId: string,
  data: OnboardingData & {
    tasteVector?: number[];
    profileSource?: ProfileSource;
  }
) {
  const existing = await getTasteProfile(userId);
  if (existing) {
    const [profile] = await db
      .update(tasteProfiles)
      .set({
        subcultures: data.subcultures,
        creators: data.creators,
        hashtags: data.hashtags,
        sounds: data.sounds,
        tasteVector: data.tasteVector,
        profileSource: data.profileSource ?? existing.profileSource,
        updatedAt: new Date(),
      })
      .where(eq(tasteProfiles.userId, userId))
      .returning();
    return profile;
  }
  const [profile] = await db
    .insert(tasteProfiles)
    .values({
      userId,
      subcultures: data.subcultures,
      creators: data.creators,
      hashtags: data.hashtags,
      sounds: data.sounds,
      tasteVector: data.tasteVector,
      profileSource: data.profileSource ?? "onboarding",
    })
    .returning();
  return profile;
}

// ── Friendships ────────────────────────────────────────

export async function sendFriendRequest(fromUserId: string, toUserId: string) {
  const [friendship] = await db
    .insert(friendships)
    .values({ userAId: fromUserId, userBId: toUserId, status: "pending" })
    .returning();
  return friendship;
}

export async function acceptFriendRequest(friendshipId: string) {
  const [friendship] = await db
    .update(friendships)
    .set({ status: "accepted" })
    .where(eq(friendships.id, friendshipId))
    .returning();
  return friendship;
}

export async function getFriends(userId: string) {
  return db
    .select()
    .from(friendships)
    .where(
      and(
        eq(friendships.status, "accepted"),
        or(
          eq(friendships.userAId, userId),
          eq(friendships.userBId, userId)
        )
      )
    );
}

export async function getPendingRequests(userId: string) {
  return db
    .select()
    .from(friendships)
    .where(
      and(
        eq(friendships.status, "pending"),
        eq(friendships.userBId, userId)
      )
    );
}

export async function getFriendship(userAId: string, userBId: string) {
  const [friendship] = await db
    .select()
    .from(friendships)
    .where(
      or(
        and(eq(friendships.userAId, userAId), eq(friendships.userBId, userBId)),
        and(eq(friendships.userAId, userBId), eq(friendships.userBId, userAId))
      )
    )
    .limit(1);
  return friendship ?? null;
}

// ── Matches ────────────────────────────────────────────

export async function findSimilarUsers(
  userId: string,
  vector: number[],
  limit = 20
) {
  const vectorStr = `[${vector.join(",")}]`;
  return db.execute(sql`
    SELECT
      tp.user_id,
      u.username,
      u.display_name,
      u.avatar_url,
      tp.subcultures,
      tp.creators,
      tp.hashtags,
      1 - (tp.taste_vector <=> ${vectorStr}::vector) as similarity
    FROM taste_profiles tp
    JOIN users u ON u.id = tp.user_id
    WHERE tp.user_id != ${userId}
      AND tp.taste_vector IS NOT NULL
    ORDER BY tp.taste_vector <=> ${vectorStr}::vector
    LIMIT ${limit}
  `);
}

export async function getCompatibilityScore(
  userAId: string,
  userBId: string
) {
  const [profileA] = await db
    .select()
    .from(tasteProfiles)
    .where(eq(tasteProfiles.userId, userAId));
  const [profileB] = await db
    .select()
    .from(tasteProfiles)
    .where(eq(tasteProfiles.userId, userBId));

  if (!profileA || !profileB) return null;

  // Calculate overlaps
  const sharedSubcultures = (profileA.subcultures ?? []).filter((s: string) =>
    (profileB.subcultures ?? []).includes(s)
  );
  const sharedCreators = (profileA.creators ?? []).filter((c: string) =>
    (profileB.creators ?? []).includes(c)
  );
  const sharedHashtags = (profileA.hashtags ?? []).filter((h: string) =>
    (profileB.hashtags ?? []).includes(h)
  );

  // If both have vectors, use cosine similarity
  if (profileA.tasteVector && profileB.tasteVector) {
    const result = await db.execute(sql`
      SELECT 1 - (
        (SELECT taste_vector FROM taste_profiles WHERE user_id = ${userAId})
        <=>
        (SELECT taste_vector FROM taste_profiles WHERE user_id = ${userBId})
      ) as similarity
    `);
    const similarity = Number(result.rows[0]?.similarity ?? 0);
    const baseScore = Math.round(similarity * 100);

    // Bonus for exact overlaps
    const bonus = Math.min(
      20,
      sharedSubcultures.length * 3 +
        sharedCreators.length * 4 +
        sharedHashtags.length * 2
    );
    const score = Math.min(100, baseScore + bonus);

    return { score, sharedSubcultures, sharedCreators, sharedHashtags };
  }

  // Fallback: overlap-based scoring
  const totalOverlaps =
    sharedSubcultures.length + sharedCreators.length + sharedHashtags.length;
  const totalPossible = Math.max(
    1,
    new Set([
      ...(profileA.subcultures ?? []),
      ...(profileB.subcultures ?? []),
      ...(profileA.creators ?? []),
      ...(profileB.creators ?? []),
      ...(profileA.hashtags ?? []),
      ...(profileB.hashtags ?? []),
    ]).size
  );
  const score = Math.round((totalOverlaps / totalPossible) * 100);

  return { score, sharedSubcultures, sharedCreators, sharedHashtags };
}

// ── Feed ───────────────────────────────────────────────

export async function getFriendProfiles(userId: string) {
  const friendsList = await getFriends(userId);
  const friendIds = friendsList.map((f) =>
    f.userAId === userId ? f.userBId : f.userAId
  );

  if (friendIds.length === 0) return [];

  return db
    .select({
      user: users,
      tasteProfile: tasteProfiles,
    })
    .from(users)
    .innerJoin(tasteProfiles, eq(users.id, tasteProfiles.userId))
    .where(sql`${users.id} = ANY(${friendIds})`);
}

// ── Reactions ──────────────────────────────────────────

export async function addReaction(data: {
  fromUserId: string;
  toUserId: string;
  targetType: "profile" | "taste" | "recap";
  emoji: string;
}) {
  const [reaction] = await db
    .insert(reactions)
    .values(data)
    .returning();
  return reaction;
}

export async function getReactionsForUser(userId: string) {
  return db
    .select()
    .from(reactions)
    .where(eq(reactions.toUserId, userId))
    .orderBy(desc(reactions.createdAt));
}
