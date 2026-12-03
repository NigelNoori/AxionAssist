import "server-only";
import { cookies } from "next/headers";
import { CLIENT_COOKIE, CLIENT_SESSION_DAYS, signClientToken } from "./client-session";

/** Signs a client in on this device with the username/password session. Server-only. */
export async function setClientCookie(userId: string) {
  (await cookies()).set(CLIENT_COOKIE, await signClientToken(userId), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: CLIENT_SESSION_DAYS * 86400,
  });
}
