import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";

export async function middleware(req: NextRequest) {
  const token = await getToken({ req, secret: process.env.AUTH_SECRET });

  const isAppRoute = req.nextUrl.pathname.startsWith("/feed") ||
    req.nextUrl.pathname.startsWith("/profile") ||
    req.nextUrl.pathname.startsWith("/matches") ||
    req.nextUrl.pathname.startsWith("/compatibility") ||
    req.nextUrl.pathname.startsWith("/settings");

  if (isAppRoute && !token) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/feed/:path*",
    "/profile/:path*",
    "/matches/:path*",
    "/compatibility/:path*",
    "/settings/:path*",
  ],
};
