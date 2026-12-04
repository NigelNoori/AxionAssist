import type { Metadata } from "next";
import Link from "next/link";
import { createHash } from "node:crypto";
import { and, eq, gt, isNull } from "drizzle-orm";
import { getDb, invites, workspaces } from "@axion/db";
import { acceptInvite } from "@/lib/actions/team";

export const metadata: Metadata = { title: "Join workspace" };

export default async function InvitePage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const db = getDb();
  let workspaceName = "Oculon Studio (demo)";
  let valid = true;
  if (db) {
    const hash = createHash("sha256").update(token).digest("hex");
    const [row] = await db
      .select({ name: workspaces.name })
      .from(invites)
      .innerJoin(workspaces, eq(workspaces.id, invites.workspaceId))
      .where(and(eq(invites.tokenHash, hash), isNull(invites.acceptedAt), gt(invites.expiresAt, new Date())))
      .limit(1);
    valid = !!row;
    if (row) workspaceName = row.name;
  }
  if (!valid) {
    return (
      <div className="text-center">
        <h1 className="font-heading text-3xl font-semibold">Invite expired</h1>
        <p className="mt-3 text-sm text-slate-600 dark:text-zinc-400">Ask a workspace admin to send a new invite.</p>
        <Link href="/" className="mt-6 inline-block text-sm text-[#007A70] dark:text-[#00E5D1]">Go home</Link>
      </div>
    );
  }
  return (
    <div className="text-center">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#007A70] dark:text-[#00E5D1]">You’re invited</p>
      <h1 className="mt-3 font-heading text-3xl font-semibold">Join {workspaceName}</h1>
      <p className="mt-3 text-sm text-slate-600 dark:text-zinc-400">You’ll get access to the workspace’s agents, projects and chats.</p>
      <form action={acceptInvite.bind(null, token)} className="mt-8">
        <button className="w-full px-6 py-3 rounded-full bg-[#00E5D1] text-[#070709] text-sm font-semibold cursor-pointer">Accept invite</button>
      </form>
    </div>
  );
}
