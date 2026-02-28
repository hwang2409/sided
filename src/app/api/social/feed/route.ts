import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { getFriendProfiles, getCompatibilityScore } from "@/lib/db/queries";
import { generateVibeDescription } from "@/lib/matching";
import type { TasteCardData } from "@/types";

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const friendProfiles = await getFriendProfiles(session.user.id);

  const feed = await Promise.all(
    friendProfiles.map(async ({ user, tasteProfile }) => {
      const compatibility = await getCompatibilityScore(
        session.user.id,
        user.id
      );

      const profile: TasteCardData = {
        username: user.username ?? user.email.split("@")[0],
        displayName: user.displayName ?? user.username ?? "Anonymous",
        avatarUrl: user.avatarUrl,
        subcultures: tasteProfile.subcultures ?? [],
        creators: tasteProfile.creators ?? [],
        hashtags: tasteProfile.hashtags ?? [],
        vibeDescription: generateVibeDescription(
          tasteProfile.subcultures ?? []
        ),
        profileSource: tasteProfile.profileSource ?? "onboarding",
      };

      return {
        profile,
        compatibilityScore: compatibility?.score ?? null,
      };
    })
  );

  return NextResponse.json({ feed });
}
