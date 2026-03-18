import { NextRequest, NextResponse } from "next/server";
import { verifyToken, COOKIE_NAME } from "@/lib/auth-token";

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Only protect /dashboard routes (not /dashboard/login)
  if (pathname.startsWith("/dashboard") && !pathname.startsWith("/dashboard/login")) {
    const token = req.cookies.get(COOKIE_NAME)?.value;

    if (!token || !(await verifyToken(token))) {
      const loginUrl = new URL("/dashboard/login", req.url);
      loginUrl.searchParams.set("from", pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*"],
};
