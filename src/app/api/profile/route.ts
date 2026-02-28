import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import {
  getTasteProfile,
  getUserById,
  updateUser,
} from "@/lib/db/queries";
import { buildTasteProfile, generateVibeDescription } from "@/lib/matching";
import type { OnboardingData, TasteCardData } from "@/types";

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const user = await getUserById(session.user.id);
  const profile = await getTasteProfile(session.user.id);

  if (!user || !profile) {
    return NextResponse.json({ error: "Profile not found" }, { status: 404 });
  }

  const data: TasteCardData = {
    username: user.username ?? user.email.split("@")[0],
    displayName: user.displayName ?? user.username ?? "Anonymous",
    avatarUrl: user.avatarUrl,
    subcultures: profile.subcultures ?? [],
    creators: profile.creators ?? [],
    hashtags: profile.hashtags ?? [],
    vibeDescription: generateVibeDescription(profile.subcultures ?? []),
    profileSource: profile.profileSource ?? "onboarding",
  };

  return NextResponse.json(data);
}

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body: OnboardingData = await req.json();

  if (!body.subcultures?.length || body.subcultures.length < 3) {
    return NextResponse.json(
      { error: "Select at least 3 subcultures" },
      { status: 400 }
    );
  }

  const profile = await buildTasteProfile(session.user.id, body);

  // Mark onboarding as completed
  await updateUser(session.user.id, { onboardingCompleted: new Date() });

  return NextResponse.json({ success: true, profileId: profile.id });
}
