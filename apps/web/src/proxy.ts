import { NextResponse, type NextRequest } from "next/server";

/**
 * Lightweight gate for private areas. The real permission checks happen
 * on the server (getViewer / requireRole) — this only avoids rendering
 * private pages for visitors without a session cookie.
 */
export function proxy(req: NextRequest) {
  const demo =
    process.env.DEMO_MODE === "true" || (!process.env.DEMO_MODE && !(process.env.AUTH_SECRET && process.env.DATABASE_URL));
  if (demo) return NextResponse.next();

  const hasSession =
    req.cookies.has("authjs.session-token") || req.cookies.has("__Secure-authjs.session-token");
  if (!hasSession) {
    const url = new URL("/login", req.url);
    url.searchParams.set("callbackUrl", req.nextUrl.pathname);
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/admin/:path*", "/onboarding"],
};
