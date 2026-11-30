"use server";

import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { creditLedger, getDb, users, workspaceMembers, workspaces } from "@axion/db";
import { auth } from "@/lib/auth";
import { authConfigured } from "@/lib/auth/config";

const Schema = z.object({
  name: z.string().trim().min(1).max(80),
  company: z.string().trim().min(1).max(80),
  goals: z.array(z.enum(["website", "agents", "marketing", "chat"])).min(1),
  plan: z.enum(["free", "starter", "pro", "agency"]).default("free"),
});

const FREE_CREDITS = 500;

function slugify(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "").slice(0, 40) || "workspace";
}

export async function completeOnboarding(input: z.input<typeof Schema>) {
  const data = Schema.parse(input);
  if (!authConfigured) redirect("/dashboard?welcome=1");

  const session = await auth();
  if (!session?.user?.id) redirect("/login");
  const db = getDb()!;
  const userId = session.user.id;

  await db.transaction(async (tx) => {
    await tx.update(users).set({ name: data.name, onboardedAt: new Date() }).where(eq(users.id, userId));
    const slug = `${slugify(data.company)}-${Math.random().toString(36).slice(2, 6)}`;
    const [ws] = await tx
      .insert(workspaces)
      .values({ name: data.company, slug, ownerId: userId, goals: data.goals, creditBalance: FREE_CREDITS })
      .returning({ id: workspaces.id });
    await tx.insert(workspaceMembers).values({ workspaceId: ws.id, userId, role: "owner" });
    await tx.insert(creditLedger).values({ workspaceId: ws.id, delta: FREE_CREDITS, reason: "plan_grant", referenceId: `welcome:${ws.id}` });
  });

  redirect(data.plan === "free" ? "/dashboard?welcome=1" : `/dashboard/billing?upgrade=${data.plan}`);
}
