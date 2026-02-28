import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import {
  getUserByUsername,
  getTasteProfile,
  getCompatibilityScore,
  getFriendship,
} from "@/lib/db/queries";
import { generateVibeDescription } from "@/lib/matching";
import type { TasteCardData } from "@/types";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ username: string }> }
) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { username } = await params;
  const user = await getUserByUsername(username);
  if (!user) {
    return NextResponse.json({ error: "User not found" }, { status: 404 });
  }

  const profile = await getTasteProfile(user.id);
  if (!profile) {
    return NextResponse.json(
      { error: "Profile not found" },
      { status: 404 }
    );
  }

  const profileData: TasteCardData = {
    username: user.username ?? user.email.split("@")[0],
    displayName: user.displayName ?? user.username ?? "Anonymous",
    avatarUrl: user.avatarUrl,
    subcultures: profile.subcultures ?? [],
    creators: profile.creators ?? [],
    hashtags: profile.hashtags ?? [],
    vibeDescription: generateVibeDescription(profile.subcultures ?? []),
    profileSource: profile.profileSource ?? "onboarding",
  };

  // Get compatibility if the requester is not the same user
  let compatibility = null;
  if (session.user.id !== user.id) {
    compatibility = await getCompatibilityScore(session.user.id, user.id);
  }

  // Get friendship status
  let friendshipStatus = null;
  if (session.user.id !== user.id) {
    const friendship = await getFriendship(session.user.id, user.id);
    friendshipStatus = friendship?.status ?? null;
  }

  return NextResponse.json({
    profile: profileData,
    compatibility,
    friendshipStatus,
  });
}
