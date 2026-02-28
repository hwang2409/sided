import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { getTopMatches } from "@/lib/matching";

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const matches = await getTopMatches(session.user.id, 20);
  return NextResponse.json({ matches });
}
