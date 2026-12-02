import { NextResponse, type NextRequest } from "next/server";
import { ADMIN_COOKIE, canAccess } from "@/lib/admin/roles";
import { verifyAdminToken } from "@/lib/admin/token";
import { CLIENT_COOKIE, verifyClientToken } from "@/lib/auth/client-session";

/**
 * Lightweight gate for private areas. Real permission checks also happen
 * on the server (getViewer / requireAdmin) — this avoids rendering private
 * pages for visitors without a valid session.
 */
export async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Admin panel: always protected (even in demo mode) by the admin password login.
  if (pathname.startsWith("/admin")) {
    if (pathname === "/admin/login") return NextResponse.next();
    const admin = await verifyAdminToken(req.cookies.get(ADMIN_COOKIE)?.value);
    if (!admin) return NextResponse.redirect(new URL("/admin/login", req.url));
    if (!canAccess(admin.role, pathname)) return NextResponse.redirect(new URL("/admin?denied=1", req.url));
    return NextResponse.next();
  }

  // Client dashboard.
  const demo =
    process.env.DEMO_MODE === "true" || (!process.env.DEMO_MODE && !(process.env.AUTH_SECRET && process.env.DATABASE_URL));
  if (demo) return NextResponse.next();

  const hasSession =
    req.cookies.has("authjs.session-token") ||
    req.cookies.has("__Secure-authjs.session-token") ||
    !!(await verifyClientToken(req.cookies.get(CLIENT_COOKIE)?.value));
  if (!hasSession) {
    const url = new URL("/login", req.url);
    url.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/admin/:path*"],
};
