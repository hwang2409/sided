import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { acceptFriendRequest } from "@/lib/db/queries";
import { db } from "@/lib/db";
import { friendships } from "@/lib/db/schema";
import { eq } from "drizzle-orm";

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { friendshipId } = await req.json();
  if (!friendshipId) {
    return NextResponse.json(
      { error: "friendshipId is required" },
      { status: 400 }
    );
  }

  // Verify the request is addressed to the current user
  const [friendship] = await db
    .select()
    .from(friendships)
    .where(eq(friendships.id, friendshipId))
    .limit(1);

  if (!friendship || friendship.userBId !== session.user.id) {
    return NextResponse.json(
      { error: "Friend request not found" },
      { status: 404 }
    );
  }

  if (friendship.status === "accepted") {
    return NextResponse.json({ error: "Already accepted" }, { status: 400 });
  }

  const updated = await acceptFriendRequest(friendshipId);
  return NextResponse.json({ success: true, friendship: updated });
}
