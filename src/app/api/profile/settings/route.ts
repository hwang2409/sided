import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { updateUser, getUserByUsername } from "@/lib/db/queries";

export async function PATCH(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const updates: Record<string, string> = {};

  if (body.username) {
    if (!/^[a-zA-Z0-9_]+$/.test(body.username)) {
      return NextResponse.json(
        { error: "Username can only contain letters, numbers, and underscores" },
        { status: 400 }
      );
    }
    const existing = await getUserByUsername(body.username);
    if (existing && existing.id !== session.user.id) {
      return NextResponse.json(
        { error: "Username already taken" },
        { status: 400 }
      );
    }
    updates.username = body.username;
  }

  if (body.displayName) updates.displayName = body.displayName;
  if (body.bio) updates.bio = body.bio;

  if (Object.keys(updates).length === 0) {
    return NextResponse.json({ error: "No changes" }, { status: 400 });
  }

  const user = await updateUser(session.user.id, updates);
  return NextResponse.json({ success: true, user });
}
