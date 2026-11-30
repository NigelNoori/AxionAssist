"use server";

import { revalidatePath } from "next/cache";
import { and, eq } from "drizzle-orm";
import { z } from "zod";
import { apiKeys, getDb } from "@axion/db";
import { requireRole } from "@/lib/auth/session";
import { randomToken, sha256 } from "@/lib/crypto";

/** Returns the raw key ONCE. Only the sha256 hash is stored. */
export async function createApiKey(name: string) {
  const parsed = z.string().trim().min(1).max(60).safeParse(name);
  if (!parsed.success) return { error: "Name is required." };
  const viewer = await requireRole("admin");
  const raw = `ax_live_${randomToken(24)}`;
  if (viewer.demo) return { key: raw, demo: true };
  await getDb()!.insert(apiKeys).values({
    workspaceId: viewer.workspace.id,
    name: parsed.data,
    prefix: raw.slice(0, 12),
    keyHash: sha256(raw),
    createdById: viewer.user.id,
  });
  revalidatePath("/dashboard/api-keys");
  return { key: raw };
}

export async function revokeApiKey(id: string) {
  const viewer = await requireRole("admin");
  if (viewer.demo) return { ok: true };
  await getDb()!
    .update(apiKeys)
    .set({ revokedAt: new Date() })
    .where(and(eq(apiKeys.id, id), eq(apiKeys.workspaceId, viewer.workspace.id)));
  revalidatePath("/dashboard/api-keys");
  return { ok: true };
}
