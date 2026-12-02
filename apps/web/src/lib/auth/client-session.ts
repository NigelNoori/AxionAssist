import { signToken, verifyToken } from "./signed-token";

/** Cookie for clients who sign in with username/email + password (Google and email-link use Auth.js sessions). */
export const CLIENT_COOKIE = "axion_client";
export const CLIENT_SESSION_DAYS = 14;

export interface ClientTokenPayload {
  sub: string; // users.id, or "env:reviewer" for the no-database review account
  exp: number;
}

export const signClientToken = (sub: string) =>
  signToken<ClientTokenPayload>("client", { sub, exp: Math.floor(Date.now() / 1000) + CLIENT_SESSION_DAYS * 86400 });

export const verifyClientToken = (token: string | undefined | null) => verifyToken<ClientTokenPayload>("client", token);
