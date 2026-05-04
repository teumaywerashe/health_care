import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Middleware for route protection.
 * Admin routes are protected — the client-side passkey check handles
 * the actual gate; here we can add additional server-side checks.
 */
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // For admin routes, we could validate a session cookie here.
  // Currently the passkey is stored in localStorage (client-side only),
  // so we redirect to the passkey modal via the admin page itself.
  if (pathname.startsWith("/admin")) {
    // In production: validate a signed JWT or session cookie
    // const token = request.cookies.get("admin-token");
    // if (!token) return NextResponse.redirect(new URL("/", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/patients/:path*"],
};
