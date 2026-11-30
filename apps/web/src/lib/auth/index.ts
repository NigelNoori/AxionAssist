import "server-only";
import NextAuth, { type NextAuthConfig } from "next-auth";
import GitHub from "next-auth/providers/github";
import Google from "next-auth/providers/google";
import Resend from "next-auth/providers/resend";
import { DrizzleAdapter } from "@auth/drizzle-adapter";
import { accounts, getDb, sessions, users, verificationTokens } from "@axion/db";
import { enabledProviders } from "./config";

const db = getDb();

const providers: NextAuthConfig["providers"] = [];
if (enabledProviders.github) providers.push(GitHub({ allowDangerousEmailAccountLinking: true }));
if (enabledProviders.google) providers.push(Google({ allowDangerousEmailAccountLinking: true }));
if (enabledProviders.email)
  providers.push(Resend({ from: process.env.EMAIL_FROM ?? "Axion Assist <login@axionassist.com>" }));

export const { handlers, auth, signIn, signOut } = NextAuth({
  // The Drizzle adapter stores users, accounts and sessions in Postgres.
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  adapter: db
    ? DrizzleAdapter(db, {
        usersTable: users as any,
        accountsTable: accounts as any,
        sessionsTable: sessions as any,
        verificationTokensTable: verificationTokens as any,
      })
    : undefined,
  session: { strategy: db ? "database" : "jwt" },
  providers,
  pages: {
    signIn: "/login",
    verifyRequest: "/verify-email",
    error: "/login",
    newUser: "/onboarding",
  },
  trustHost: true,
  callbacks: {
    session({ session, user }) {
      if (user && session.user) session.user.id = user.id;
      return session;
    },
  },
});
