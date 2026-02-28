import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { getCompatibilityScore, getUserById } from "@/lib/db/queries";

export async function GET(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const userId = req.nextUrl.searchParams.get("userId");
  if (!userId) {
    return NextResponse.json(
      { error: "userId is required" },
      { status: 400 }
    );
  }

  const otherUser = await getUserById(userId);
  if (!otherUser) {
    return NextResponse.json({ error: "User not found" }, { status: 404 });
  }

  const compatibility = await getCompatibilityScore(session.user.id, userId);

  return NextResponse.json({
    compatibility,
    username: otherUser.displayName ?? otherUser.username ?? "Unknown",
  });
}
