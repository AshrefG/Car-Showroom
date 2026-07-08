import { NextRequest, NextResponse } from "next/server";
import { verifySessionToken } from "@/server/auth/jwt";

/**
 * Edge middleware: guards future /admin surfaces. Public pages and
 * API routes handle their own auth via src/server/auth.
 */
export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname.startsWith("/admin")) {
    const cookieName = process.env.SESSION_COOKIE_NAME ?? "bmw_session";
    const token = request.cookies.get(cookieName)?.value;
    const session = token ? await verifySessionToken(token) : null;
    if (!session) {
      const url = request.nextUrl.clone();
      url.pathname = "/";
      return NextResponse.redirect(url);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
