import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import {
  getUserByUsername,
  getFriendship,
  sendFriendRequest,
} from "@/lib/db/queries";

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { username } = await req.json();
  if (!username) {
    return NextResponse.json(
      { error: "Username is required" },
      { status: 400 }
    );
  }

  const targetUser = await getUserByUsername(username);
  if (!targetUser) {
    return NextResponse.json({ error: "User not found" }, { status: 404 });
  }

  if (targetUser.id === session.user.id) {
    return NextResponse.json(
      { error: "You can't add yourself" },
      { status: 400 }
    );
  }

  const existing = await getFriendship(session.user.id, targetUser.id);
  if (existing) {
    return NextResponse.json(
      { error: "Friend request already exists" },
      { status: 400 }
    );
  }

  const friendship = await sendFriendRequest(session.user.id, targetUser.id);
  return NextResponse.json({ success: true, friendshipId: friendship.id });
}
