import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { getPendingRequests, getUserById } from "@/lib/db/queries";

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const pending = await getPendingRequests(session.user.id);

  const requests = await Promise.all(
    pending.map(async (friendship) => {
      const sender = await getUserById(friendship.userAId);
      return {
        id: friendship.id,
        username: sender?.username ?? sender?.email?.split("@")[0] ?? "unknown",
      };
    })
  );

  return NextResponse.json({ requests });
}
