/**
 * Oculon Studio — database schema (PostgreSQL + pgvector).
 *
 * Multi-tenant model: almost everything belongs to a `workspace`.
 * Every server query MUST be scoped by workspaceId and checked against
 * workspace_members (see apps/web/src/lib/auth/permissions.ts).
 */
import { relations, sql } from "drizzle-orm";
import {
  boolean,
  date,
  index,
  integer,
  jsonb,
  numeric,
  pgEnum,
  pgTable,
  primaryKey,
  text,
  timestamp,
  uniqueIndex,
  uuid,
  vector,
} from "drizzle-orm/pg-core";

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

const id = () => uuid("id").primaryKey().defaultRandom();
const timestamps = {
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date()),
};

/** Must match the embedding model in packages/ai (text-embedding-3-small / gemini-embedding = 1536). */
export const EMBEDDING_DIMENSIONS = 1536;

/* ------------------------------------------------------------------ */
/* Enums                                                               */
/* ------------------------------------------------------------------ */

export const workspaceRole = pgEnum("workspace_role", ["owner", "admin", "member"]);
export const platformRole = pgEnum("platform_role", ["user", "agents_admin", "master_admin"]);
export const planTier = pgEnum("plan_tier", ["free", "starter", "pro", "agency", "enterprise"]);
export const subscriptionStatus = pgEnum("subscription_status", [
  "trialing",
  "active",
  "past_due",
  "canceled",
  "incomplete",
  "unpaid",
]);
export const messageRole = pgEnum("message_role", ["system", "user", "assistant", "tool"]);
export const agentStatus = pgEnum("agent_status", ["draft", "active", "paused", "archived"]);
export const runStatus = pgEnum("run_status", [
  "queued",
  "running",
  "succeeded",
  "failed",
  "canceled",
]);
export const logLevel = pgEnum("log_level", ["debug", "info", "warn", "error"]);
export const projectStatus = pgEnum("project_status", ["draft", "building", "live", "archived"]);
export const deploymentStatus = pgEnum("deployment_status", [
  "queued",
  "building",
  "ready",
  "error",
  "canceled",
]);
export const integrationProvider = pgEnum("integration_provider", [
  "github",
  "google",
  "anthropic",
  "openai",
  "figma",
  "vercel",
  "netlify",
  "slack",
  "hubspot",
]);
export const leadStatus = pgEnum("lead_status", ["new", "contacted", "qualified", "won", "lost"]);
export const ticketStatus = pgEnum("ticket_status", ["open", "pending", "resolved", "closed"]);
export const campaignStatus = pgEnum("campaign_status", ["draft", "scheduled", "running", "done"]);
export const contentKind = pgEnum("content_kind", ["blog", "social", "email", "ad", "landing"]);

/* ------------------------------------------------------------------ */
/* Auth.js tables (names follow @auth/drizzle-adapter conventions)     */
/* ------------------------------------------------------------------ */

export const users = pgTable("users", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: text("name"),
  email: text("email").notNull().unique(),
  /** Optional sign-in name for username + password login. */
  username: text("username").unique(),
  emailVerified: timestamp("email_verified", { withTimezone: true, mode: "date" }),
  image: text("image"),
  passwordHash: text("password_hash"),
  /** Set when an admin resets the password: the person must choose a new one at next sign-in. */
  mustChangePassword: boolean("must_change_password").notNull().default(false),
  /** Sessions issued before this moment are no longer accepted. */
  passwordChangedAt: timestamp("password_changed_at", { withTimezone: true }),
  /** Mobile for urgent alerts (clients). */
  alertPhone: text("alert_phone"),
  notificationPrefs: jsonb("notification_prefs").$type<Record<string, boolean>>(),
  platformRole: platformRole("platform_role").notNull().default("user"),
  twoFactorEnabled: boolean("two_factor_enabled").notNull().default(false),
  onboardedAt: timestamp("onboarded_at", { withTimezone: true }),
  suspendedAt: timestamp("suspended_at", { withTimezone: true }),
  ...timestamps,
});

export const accounts = pgTable(
  "accounts",
  {
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    type: text("type").notNull(),
    provider: text("provider").notNull(),
    providerAccountId: text("provider_account_id").notNull(),
    refresh_token: text("refresh_token"),
    access_token: text("access_token"),
    expires_at: integer("expires_at"),
    token_type: text("token_type"),
    scope: text("scope"),
    id_token: text("id_token"),
    session_state: text("session_state"),
  },
  (t) => [primaryKey({ columns: [t.provider, t.providerAccountId] })],
);

export const sessions = pgTable("sessions", {
  sessionToken: text("session_token").primaryKey(),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  expires: timestamp("expires", { withTimezone: true, mode: "date" }).notNull(),
});

/** One-time links for "Forgot password". Only a SHA-256 of the token is stored. */
export const passwordResetTokens = pgTable(
  "password_reset_tokens",
  {
    id: id(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    tokenHash: text("token_hash").notNull().unique(),
    expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
    usedAt: timestamp("used_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("password_reset_tokens_user_idx").on(t.userId)],
);

export const verificationTokens = pgTable(
  "verification_tokens",
  {
    identifier: text("identifier").notNull(),
    token: text("token").notNull(),
    expires: timestamp("expires", { withTimezone: true, mode: "date" }).notNull(),
  },
  (t) => [primaryKey({ columns: [t.identifier, t.token] })],
);

/* ------------------------------------------------------------------ */
/* Workspaces & teams                                                  */
/* ------------------------------------------------------------------ */

export const workspaces = pgTable("workspaces", {
  id: id(),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
  ownerId: uuid("owner_id")
    .notNull()
    .references(() => users.id),
  plan: planTier("plan").notNull().default("free"),
  stripeCustomerId: text("stripe_customer_id").unique(),
  creditBalance: integer("credit_balance").notNull().default(0),
  goals: jsonb("goals").$type<string[]>().default([]),
  phone: text("phone"),
  address: text("address"),
  ...timestamps,
});

export const workspaceMembers = pgTable(
  "workspace_members",
  {
    workspaceId: uuid("workspace_id")
      .notNull()
      .references(() => workspaces.id, { onDelete: "cascade" }),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    role: workspaceRole("role").notNull().default("member"),
    ...timestamps,
  },
  (t) => [primaryKey({ columns: [t.workspaceId, t.userId] })],
);

export const invites = pgTable("invites", {
  id: id(),
  workspaceId: uuid("workspace_id")
    .notNull()
    .references(() => workspaces.id, { onDelete: "cascade" }),
  email: text("email").notNull(),
  role: workspaceRole("role").notNull().default("member"),
  tokenHash: text("token_hash").notNull().unique(),
  invitedById: uuid("invited_by_id").references(() => users.id),
  expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
  acceptedAt: timestamp("accepted_at", { withTimezone: true }),
  ...timestamps,
});

/* ------------------------------------------------------------------ */
/* Billing & credits                                                   */
/* ------------------------------------------------------------------ */

export const subscriptions = pgTable("subscriptions", {
  id: id(),
  workspaceId: uuid("workspace_id")
    .notNull()
    .references(() => workspaces.id, { onDelete: "cascade" }),
  stripeSubscriptionId: text("stripe_subscription_id").notNull().unique(),
  stripePriceId: text("stripe_price_id").notNull(),
  plan: planTier("plan").notNull(),
  status: subscriptionStatus("status").notNull(),
  currentPeriodEnd: timestamp("current_period_end", { withTimezone: true }),
  cancelAtPeriodEnd: boolean("cancel_at_period_end").notNull().default(false),
  ...timestamps,
});

/** Append-only ledger. Balance = SUM(delta). workspaces.credit_balance is a cached copy. */
export const creditLedger = pgTable(
  "credit_ledger",
  {
    id: id(),
    workspaceId: uuid("workspace_id")
      .notNull()
      .references(() => workspaces.id, { onDelete: "cascade" }),
    delta: integer("delta").notNull(),
    reason: text("reason").notNull(), // "plan_grant" | "purchase" | "ai_usage" | "refund" | "admin_adjust"
    referenceId: text("reference_id"), // stripe invoice id, usage_event id, ...
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    index("credit_ledger_ws_idx").on(t.workspaceId, t.createdAt),
    uniqueIndex("credit_ledger_ref_uq").on(t.reason, t.referenceId),
  ],
);

export const invoices = pgTable("invoices", {
  id: id(),
  workspaceId: uuid("workspace_id")
    .notNull()
    .references(() => workspaces.id, { onDelete: "cascade" }),
  stripeInvoiceId: text("stripe_invoice_id").notNull().unique(),
  amountCents: integer("amount_cents").notNull(),
  currency: text("currency").notNull().default("cad"),
  status: text("status").notNull(),
  hostedUrl: text("hosted_url"),
  pdfUrl: text("pdf_url"),
  ...timestamps,
});

/** Idempotency for Stripe (and other) webhooks. */
export const webhookEvents = pgTable("webhook_events", {
  id: text("id").primaryKey(), // provider event id
  provider: text("provider").notNull(),
  type: text("type").notNull(),
  processedAt: timestamp("processed_at", { withTimezone: true }).notNull().defaultNow(),
});

/* ------------------------------------------------------------------ */
/* AI chat                                                             */
/* ------------------------------------------------------------------ */

export const conversations = pgTable(
  "conversations",
  {
    id: id(),
    workspaceId: uuid("workspace_id")
      .notNull()
      .references(() => workspaces.id, { onDelete: "cascade" }),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    title: text("title").notNull().default("New chat"),
    model: text("model").notNull(),
    pinned: boolean("pinned").notNull().default(false),
    ...timestamps,
  },
  (t) => [index("conversations_ws_user_idx").on(t.workspaceId, t.userId, t.updatedAt)],
);

export const messages = pgTable(
  "messages",
  {
    id: id(),
    conversationId: uuid("conversation_id")
      .notNull()
      .references(() => conversations.id, { onDelete: "cascade" }),
    role: messageRole("role").notNull(),
    content: text("content").notNull(),
    parts: jsonb("parts"), // AI SDK UIMessage parts (tool calls, files, ...)
    model: text("model"),
    inputTokens: integer("input_tokens").default(0),
    outputTokens: integer("output_tokens").default(0),
    costMicros: integer("cost_micros").default(0), // USD * 1e6
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("messages_conv_idx").on(t.conversationId, t.createdAt)],
);

/* ------------------------------------------------------------------ */
/* Agents                                                              */
/* ------------------------------------------------------------------ */

export const agents = pgTable("agents", {
  id: id(),
  workspaceId: uuid("workspace_id")
    .notNull()
    .references(() => workspaces.id, { onDelete: "cascade" }),
  name: text("name").notNull(),
  description: text("description"),
  status: agentStatus("status").notNull().default("draft"),
  model: text("model").notNull(),
  systemPrompt: text("system_prompt"),
  currentVersionId: uuid("current_version_id"),
  createdById: uuid("created_by_id").references(() => users.id),
  ...timestamps,
});

/** Immutable snapshot of the React Flow graph each time an agent is published. */
export const agentVersions = pgTable("agent_versions", {
  id: id(),
  agentId: uuid("agent_id")
    .notNull()
    .references(() => agents.id, { onDelete: "cascade" }),
  version: integer("version").notNull(),
  graph: jsonb("graph").notNull(), // { nodes, edges } from React Flow
  tools: jsonb("tools").$type<string[]>().notNull().default([]),
  memory: jsonb("memory").$type<{ enabled: boolean; fileIds?: string[] }>(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const agentRuns = pgTable(
  "agent_runs",
  {
    id: id(),
    agentId: uuid("agent_id")
      .notNull()
      .references(() => agents.id, { onDelete: "cascade" }),
    agentVersionId: uuid("agent_version_id").references(() => agentVersions.id),
    workspaceId: uuid("workspace_id")
      .notNull()
      .references(() => workspaces.id, { onDelete: "cascade" }),
    triggeredById: uuid("triggered_by_id").references(() => users.id),
    trigger: text("trigger").notNull().default("manual"), // manual | schedule | webhook | api
    status: runStatus("status").notNull().default("queued"),
    input: jsonb("input"),
    output: jsonb("output"),
    error: text("error"),
    creditsUsed: integer("credits_used").notNull().default(0),
    traceId: text("trace_id"), // Langfuse
    startedAt: timestamp("started_at", { withTimezone: true }),
    finishedAt: timestamp("finished_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("agent_runs_agent_idx").on(t.agentId, t.createdAt)],
);

export const agentRunLogs = pgTable(
  "agent_run_logs",
  {
    id: id(),
    runId: uuid("run_id")
      .notNull()
      .references(() => agentRuns.id, { onDelete: "cascade" }),
    level: logLevel("level").notNull().default("info"),
    step: text("step"),
    message: text("message").notNull(),
    data: jsonb("data"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("agent_run_logs_run_idx").on(t.runId, t.createdAt)],
);

/* ------------------------------------------------------------------ */
/* Website projects                                                    */
/* ------------------------------------------------------------------ */

export const projects = pgTable("projects", {
  id: id(),
  workspaceId: uuid("workspace_id")
    .notNull()
    .references(() => workspaces.id, { onDelete: "cascade" }),
  name: text("name").notNull(),
  slug: text("slug").notNull(),
  status: projectStatus("status").notNull().default("draft"),
  framework: text("framework").notNull().default("nextjs"),
  githubRepo: text("github_repo"), // owner/name
  productionUrl: text("production_url"),
  previewUrl: text("preview_url"),
  ...timestamps,
});

export const projectFiles = pgTable(
  "project_files",
  {
    id: id(),
    projectId: uuid("project_id")
      .notNull()
      .references(() => projects.id, { onDelete: "cascade" }),
    path: text("path").notNull(),
    content: text("content").notNull(),
    ...timestamps,
  },
  (t) => [uniqueIndex("project_files_path_uq").on(t.projectId, t.path)],
);

export const deployments = pgTable("deployments", {
  id: id(),
  projectId: uuid("project_id")
    .notNull()
    .references(() => projects.id, { onDelete: "cascade" }),
  provider: text("provider").notNull(), // vercel | netlify | vps
  status: deploymentStatus("status").notNull().default("queued"),
  url: text("url"),
  commitSha: text("commit_sha"),
  log: text("log"),
  ...timestamps,
});

/* ------------------------------------------------------------------ */
/* Integrations                                                        */
/* ------------------------------------------------------------------ */

export const integrations = pgTable(
  "integrations",
  {
    id: id(),
    workspaceId: uuid("workspace_id")
      .notNull()
      .references(() => workspaces.id, { onDelete: "cascade" }),
    provider: integrationProvider("provider").notNull(),
    externalAccountId: text("external_account_id"),
    /** AES-256-GCM encrypted JSON ({ accessToken, refreshToken, apiKey, installationId }). */
    encryptedCredentials: text("encrypted_credentials").notNull(),
    scopes: jsonb("scopes").$type<string[]>().default([]),
    connectedById: uuid("connected_by_id").references(() => users.id),
    ...timestamps,
  },
  (t) => [uniqueIndex("integrations_ws_provider_uq").on(t.workspaceId, t.provider)],
);

/* ------------------------------------------------------------------ */
/* Files & knowledge (RAG)                                             */
/* ------------------------------------------------------------------ */

export const files = pgTable("files", {
  id: id(),
  workspaceId: uuid("workspace_id")
    .notNull()
    .references(() => workspaces.id, { onDelete: "cascade" }),
  uploadedById: uuid("uploaded_by_id").references(() => users.id),
  name: text("name").notNull(),
  mimeType: text("mime_type").notNull(),
  sizeBytes: integer("size_bytes").notNull(),
  storageKey: text("storage_key").notNull(), // object storage key (R2/B2/S3)
  indexedAt: timestamp("indexed_at", { withTimezone: true }),
  ...timestamps,
});

export const documentChunks = pgTable(
  "document_chunks",
  {
    id: id(),
    fileId: uuid("file_id")
      .notNull()
      .references(() => files.id, { onDelete: "cascade" }),
    workspaceId: uuid("workspace_id")
      .notNull()
      .references(() => workspaces.id, { onDelete: "cascade" }),
    chunkIndex: integer("chunk_index").notNull(),
    content: text("content").notNull(),
    embedding: vector("embedding", { dimensions: EMBEDDING_DIMENSIONS }).notNull(),
    tokenCount: integer("token_count"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    index("document_chunks_embedding_idx").using("hnsw", t.embedding.op("vector_cosine_ops")),
    index("document_chunks_ws_idx").on(t.workspaceId),
  ],
);

/* ------------------------------------------------------------------ */
/* Marketing                                                           */
/* ------------------------------------------------------------------ */

export const campaigns = pgTable("campaigns", {
  id: id(),
  workspaceId: uuid("workspace_id")
    .notNull()
    .references(() => workspaces.id, { onDelete: "cascade" }),
  name: text("name").notNull(),
  goal: text("goal"),
  status: campaignStatus("status").notNull().default("draft"),
  channels: jsonb("channels").$type<string[]>().default([]),
  startsAt: timestamp("starts_at", { withTimezone: true }),
  endsAt: timestamp("ends_at", { withTimezone: true }),
  metrics: jsonb("metrics").$type<Record<string, number>>().default({}),
  ...timestamps,
});

export const contentItems = pgTable("content_items", {
  id: id(),
  workspaceId: uuid("workspace_id")
    .notNull()
    .references(() => workspaces.id, { onDelete: "cascade" }),
  campaignId: uuid("campaign_id").references(() => campaigns.id, { onDelete: "set null" }),
  kind: contentKind("kind").notNull(),
  title: text("title"),
  body: text("body").notNull(),
  scheduledFor: timestamp("scheduled_for", { withTimezone: true }),
  publishedAt: timestamp("published_at", { withTimezone: true }),
  ...timestamps,
});

/* ------------------------------------------------------------------ */
/* Developer API & usage                                               */
/* ------------------------------------------------------------------ */

export const apiKeys = pgTable("api_keys", {
  id: id(),
  workspaceId: uuid("workspace_id")
    .notNull()
    .references(() => workspaces.id, { onDelete: "cascade" }),
  name: text("name").notNull(),
  prefix: text("prefix").notNull(), // first 8 chars shown in UI, e.g. "ax_live_3f9a"
  keyHash: text("key_hash").notNull().unique(), // sha256 — never store the raw key
  lastUsedAt: timestamp("last_used_at", { withTimezone: true }),
  revokedAt: timestamp("revoked_at", { withTimezone: true }),
  createdById: uuid("created_by_id").references(() => users.id),
  ...timestamps,
});

export const usageEvents = pgTable(
  "usage_events",
  {
    id: id(),
    workspaceId: uuid("workspace_id")
      .notNull()
      .references(() => workspaces.id, { onDelete: "cascade" }),
    userId: uuid("user_id").references(() => users.id),
    apiKeyId: uuid("api_key_id").references(() => apiKeys.id),
    kind: text("kind").notNull(), // chat | agent_run | embedding | generation
    model: text("model"),
    inputTokens: integer("input_tokens").notNull().default(0),
    outputTokens: integer("output_tokens").notNull().default(0),
    costUsd: numeric("cost_usd", { precision: 12, scale: 6 }).notNull().default("0"),
    credits: integer("credits").notNull().default(0),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("usage_events_ws_idx").on(t.workspaceId, t.createdAt)],
);

/* ------------------------------------------------------------------ */
/* Leads, support, notifications, audit                                */
/* ------------------------------------------------------------------ */

export const leads = pgTable("leads", {
  id: id(),
  referenceId: text("reference_id").notNull().unique(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  company: text("company"),
  phone: text("phone"),
  /** When the person ticked the SMS opt-in box (null = no SMS consent). */
  smsConsentAt: timestamp("sms_consent_at", { withTimezone: true }),
  service: text("service"),
  budget: text("budget"),
  details: text("details"),
  source: text("source").notNull().default("contact_form"), // contact_form | ai_chat | newsletter
  status: leadStatus("status").notNull().default("new"),
  ...timestamps,
});

/* ------------------------------------------------------------------ */
/* Bookings (free discovery calls, client meetings)                     */
/* ------------------------------------------------------------------ */

export const bookingStatus = pgEnum("booking_status", ["pending", "accepted", "tentative", "declined", "cancelled"]);

/**
 * One meeting on one day + slot. `day` and `slot` are in Calgary time (America/Edmonton).
 * A slot can only hold one active booking (pending/accepted/tentative).
 */
export const bookings = pgTable(
  "bookings",
  {
    id: id(),
    day: date("day").notNull(), // YYYY-MM-DD
    slot: text("slot").notNull(), // "09:00"
    durationMin: integer("duration_min").notNull().default(20),
    title: text("title").notNull().default("Discovery call"),
    name: text("name").notNull(),
    email: text("email").notNull(),
    phone: text("phone"),
    /** When the person ticked the SMS opt-in box (null = no SMS consent). */
    smsConsentAt: timestamp("sms_consent_at", { withTimezone: true }),
    business: text("business"),
    topic: text("topic"),
    notes: text("notes"),
    meetingType: text("meeting_type").notNull().default("video"), // video | phone | in_person
    status: bookingStatus("status").notNull().default("pending"),
    source: text("source").notNull().default("website"), // website | admin
    ...timestamps,
  },
  (t) => [
    index("bookings_day_idx").on(t.day),
    uniqueIndex("bookings_active_slot_uq").on(t.day, t.slot).where(sql`status in ('pending','accepted','tentative')`),
  ],
);

/** Days the team closed for bookings (holidays, busy days). */
export const bookingBlocks = pgTable("booking_blocks", {
  day: date("day").primaryKey(),
  reason: text("reason"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const newsletterSubscribers = pgTable("newsletter_subscribers", {
  email: text("email").primaryKey(),
  confirmedAt: timestamp("confirmed_at", { withTimezone: true }),
  unsubscribedAt: timestamp("unsubscribed_at", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const supportTickets = pgTable("support_tickets", {
  id: id(),
  workspaceId: uuid("workspace_id").references(() => workspaces.id, { onDelete: "cascade" }),
  userId: uuid("user_id").references(() => users.id),
  subject: text("subject").notNull(),
  body: text("body").notNull(),
  status: ticketStatus("status").notNull().default("open"),
  priority: text("priority").notNull().default("normal"),
  ...timestamps,
});

export const notifications = pgTable(
  "notifications",
  {
    id: id(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    workspaceId: uuid("workspace_id").references(() => workspaces.id, { onDelete: "cascade" }),
    kind: text("kind").notNull(),
    title: text("title").notNull(),
    body: text("body"),
    href: text("href"),
    readAt: timestamp("read_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("notifications_user_idx").on(t.userId, t.createdAt)],
);

export const auditLogs = pgTable(
  "audit_logs",
  {
    id: id(),
    actorId: uuid("actor_id").references(() => users.id),
    workspaceId: uuid("workspace_id").references(() => workspaces.id, { onDelete: "set null" }),
    action: text("action").notNull(), // e.g. "admin.user.impersonate"
    target: text("target"),
    metadata: jsonb("metadata"),
    ip: text("ip"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("audit_logs_created_idx").on(t.createdAt)],
);

/* ------------------------------------------------------------------ */
/* Relations                                                           */
/* ------------------------------------------------------------------ */

export const workspacesRelations = relations(workspaces, ({ many, one }) => ({
  owner: one(users, { fields: [workspaces.ownerId], references: [users.id] }),
  members: many(workspaceMembers),
  agents: many(agents),
  projects: many(projects),
}));

export const workspaceMembersRelations = relations(workspaceMembers, ({ one }) => ({
  workspace: one(workspaces, {
    fields: [workspaceMembers.workspaceId],
    references: [workspaces.id],
  }),
  user: one(users, { fields: [workspaceMembers.userId], references: [users.id] }),
}));

export const conversationsRelations = relations(conversations, ({ many }) => ({
  messages: many(messages),
}));

export const messagesRelations = relations(messages, ({ one }) => ({
  conversation: one(conversations, {
    fields: [messages.conversationId],
    references: [conversations.id],
  }),
}));

export const agentsRelations = relations(agents, ({ many }) => ({
  versions: many(agentVersions),
  runs: many(agentRuns),
}));

export const agentRunsRelations = relations(agentRuns, ({ one, many }) => ({
  agent: one(agents, { fields: [agentRuns.agentId], references: [agents.id] }),
  logs: many(agentRunLogs),
}));

/** Run once on a fresh database (also done in infra/postgres/init.sql). */
export const enableExtensionsSql = sql`CREATE EXTENSION IF NOT EXISTS vector; CREATE EXTENSION IF NOT EXISTS pgcrypto;`;
