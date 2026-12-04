"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { and, eq, gt, isNull } from "drizzle-orm";
import { z } from "zod";
import { auditLogs, getDb, invites, workspaceMembers } from "@axion/db";
import { auth } from "@/lib/auth";
import { requireRole } from "@/lib/auth/session";
import { randomToken, sha256 } from "@/lib/crypto";
import { sendEmail } from "@/lib/email/send";
import { SITE } from "@/lib/site";

export async function inviteMember(formData: FormData) {
  const parsed = z
    .object({ email: z.string().trim().email(), role: z.enum(["admin", "member"]) })
    .safeParse({ email: formData.get("email"), role: formData.get("role") ?? "member" });
  if (!parsed.success) return { error: "Enter a valid email." };

  const viewer = await requireRole("admin");
  if (viewer.demo) return { ok: true, demo: true };
  const db = getDb()!;
  const token = randomToken();
  await db.insert(invites).values({
    workspaceId: viewer.workspace.id,
    email: parsed.data.email.toLowerCase(),
    role: parsed.data.role,
    tokenHash: sha256(token),
    invitedById: viewer.user.id,
    expiresAt: new Date(Date.now() + 7 * 24 * 3600 * 1000),
  });
  await sendEmail({
    to: parsed.data.email,
    subject: `${viewer.user.name} invited you to ${viewer.workspace.name} on Oculon Studio`,
    html: `<p>You've been invited to join <b>${viewer.workspace.name}</b>.</p><p><a href="${SITE.url}/invite/${token}">Accept invite</a> (expires in 7 days)</p>`,
  });
  await db.insert(auditLogs).values({ actorId: viewer.user.id, workspaceId: viewer.workspace.id, action: "team.invite", target: parsed.data.email });
  revalidatePath("/dashboard/settings");
  return { ok: true };
}

export async function acceptInvite(token: string) {
  const db = getDb();
  if (!db) redirect("/dashboard");
  const session = await auth();
  if (!session?.user?.id) redirect(`/login?callbackUrl=/invite/${token}`);

  const [invite] = await db
    .select()
    .from(invites)
    .where(and(eq(invites.tokenHash, sha256(token)), isNull(invites.acceptedAt), gt(invites.expiresAt, new Date())))
    .limit(1);
  if (!invite) redirect("/dashboard");
  if (invite.email.toLowerCase() !== (session.user.email ?? "").toLowerCase()) {
    redirect("/login?error=invite_email_mismatch");
  }

  await db.transaction(async (tx) => {
    await tx
      .insert(workspaceMembers)
      .values({ workspaceId: invite.workspaceId, userId: session.user.id, role: invite.role })
      .onConflictDoNothing();
    await tx.update(invites).set({ acceptedAt: new Date() }).where(eq(invites.id, invite.id));
  });
  redirect("/dashboard");
}

export async function removeMember(userId: string) {
  const viewer = await requireRole("admin");
  if (viewer.demo) return { ok: true, demo: true };
  if (userId === viewer.user.id) return { error: "You can't remove yourself." };
  const db = getDb()!;
  await db.delete(workspaceMembers).where(and(eq(workspaceMembers.workspaceId, viewer.workspace.id), eq(workspaceMembers.userId, userId)));
  await db.insert(auditLogs).values({ actorId: viewer.user.id, workspaceId: viewer.workspace.id, action: "team.remove", target: userId });
  revalidatePath("/dashboard/settings");
  return { ok: true };
}
