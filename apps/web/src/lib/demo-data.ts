/**
 * Sample data for demo mode (no database yet) and for the client showcase.
 * When DATABASE_URL + AUTH_SECRET are set and DEMO_MODE=false, pages read
 * from Postgres instead (see lib/data/*).
 */

export const DEMO_USER = {
  id: "00000000-0000-4000-8000-000000000001",
  name: "Nigel Noori",
  email: "nigel@axionassist.com",
  image: null,
  isSuperadmin: true,
};

export const DEMO_WORKSPACE = {
  id: "00000000-0000-4000-8000-0000000000aa",
  name: "Axion Studio",
  slug: "axion-studio",
  plan: "pro",
  creditBalance: 48_240,
};

export const OVERVIEW_STATS = [
  { label: "Agent runs (30d)", value: "12,480", delta: "+18%", up: true },
  { label: "Leads qualified", value: "1,932", delta: "+24%", up: true },
  { label: "Sites live", value: "37", delta: "+3", up: true },
  { label: "Avg. response time", value: "1.4s", delta: "-0.3s", up: true },
];

export const USAGE_SERIES = Array.from({ length: 30 }, (_, i) => {
  const d = new Date(Date.UTC(2026, 10, 1 + i));
  const base = 900 + Math.round(400 * Math.sin(i / 4) + i * 28);
  return {
    date: d.toISOString().slice(5, 10),
    credits: base + (i % 7 === 5 ? -300 : 0),
    runs: Math.round(base / 2.2),
    visitors: 1800 + Math.round(600 * Math.sin(i / 3)) + i * 40,
    conversions: 40 + Math.round(15 * Math.cos(i / 5)) + Math.round(i * 1.4),
  };
});

export const MODEL_SPLIT = [
  { name: "Claude Sonnet", value: 46 },
  { name: "Gemini Flash", value: 31 },
  { name: "GPT", value: 15 },
  { name: "Claude Haiku", value: 8 },
];

export const ACTIVITY = [
  { id: "a1", icon: "bot", text: "Lead qualifier booked 3 discovery calls", time: "4 min ago" },
  { id: "a2", icon: "git", text: "PR #128 opened on axion/landing-v2 by Site Builder agent", time: "22 min ago" },
  { id: "a3", icon: "rocket", text: "kinetix-arch.com deployed to production", time: "1 h ago" },
  { id: "a4", icon: "mail", text: "Campaign “Black Friday 3D” sent to 4,210 contacts", time: "3 h ago" },
  { id: "a5", icon: "user", text: "Maya Chen joined the workspace", time: "Yesterday" },
];

export const CONVERSATIONS = [
  { id: "c1", title: "Landing page copy for Aether EV", model: "claude-sonnet-5-5", updated: "2 min ago", pinned: true },
  { id: "c2", title: "RAG chunking strategy for legal docs", model: "claude-sonnet-5-5", updated: "1 h ago" },
  { id: "c3", title: "Q4 social calendar ideas", model: "gemini-3.5-flash", updated: "Yesterday" },
  { id: "c4", title: "Fix hydration error in Next.js", model: "gpt-6-astra", updated: "Nov 24" },
];

export type AgentStatus = "active" | "paused" | "draft";
export interface DemoAgent {
  id: string;
  name: string;
  description: string;
  status: AgentStatus;
  model: string;
  runs: number;
  successRate: number;
  lastRun: string;
  tools: string[];
  trigger: string;
}

export const AGENTS: DemoAgent[] = [
  {
    id: "lead-qualifier",
    name: "Lead Qualifier",
    description: "Scores inbound leads from the website and HubSpot, then books calls for high-intent ones.",
    status: "active",
    model: "claude-sonnet-5-5",
    runs: 6_212,
    successRate: 98.4,
    lastRun: "4 min ago",
    tools: ["HubSpot", "Google Calendar", "Email"],
    trigger: "Webhook · new lead",
  },
  {
    id: "site-builder",
    name: "Site Builder",
    description: "Turns a brief into a Next.js + Tailwind site, opens a GitHub PR and deploys a preview.",
    status: "active",
    model: "claude-sonnet-5-5",
    runs: 412,
    successRate: 93.1,
    lastRun: "22 min ago",
    tools: ["GitHub", "Sandbox", "Vercel"],
    trigger: "Manual",
  },
  {
    id: "support-concierge",
    name: "Support Concierge",
    description: "Answers customer questions from the knowledge base with citations; escalates to Slack.",
    status: "active",
    model: "gemini-3.5-flash",
    runs: 5_390,
    successRate: 96.7,
    lastRun: "1 min ago",
    tools: ["Knowledge base", "Slack"],
    trigger: "Chat widget",
  },
  {
    id: "content-engine",
    name: "Content Engine",
    description: "Drafts weekly blog posts and social threads from product updates.",
    status: "paused",
    model: "gpt-6-astra",
    runs: 466,
    successRate: 99.1,
    lastRun: "3 days ago",
    tools: ["Web search", "Marketing Hub"],
    trigger: "Schedule · Mondays 9:00",
  },
  {
    id: "invoice-chaser",
    name: "Invoice Chaser",
    description: "Follows up on overdue Stripe invoices with polite, escalating reminders.",
    status: "draft",
    model: "claude-haiku-5-5",
    runs: 0,
    successRate: 0,
    lastRun: "Never",
    tools: ["Stripe", "Email"],
    trigger: "Schedule · daily",
  },
];

export const RUNS = [
  { id: "run_8f2c1a", agent: "Lead Qualifier", status: "succeeded", duration: "41s", credits: 18, started: "4 min ago", trigger: "webhook" },
  { id: "run_8f2b77", agent: "Support Concierge", status: "succeeded", duration: "3s", credits: 4, started: "6 min ago", trigger: "chat" },
  { id: "run_8f2a10", agent: "Site Builder", status: "running", duration: "2m 10s", credits: 96, started: "9 min ago", trigger: "manual" },
  { id: "run_8f2913", agent: "Lead Qualifier", status: "failed", duration: "12s", credits: 3, started: "48 min ago", trigger: "webhook" },
  { id: "run_8f27c0", agent: "Content Engine", status: "succeeded", duration: "1m 22s", credits: 140, started: "3 days ago", trigger: "schedule" },
];

export const RUN_LOGS = [
  { t: "00:00.000", level: "info", step: "trigger", msg: "Webhook received: lead jane@northwind.io" },
  { t: "00:00.412", level: "info", step: "enrich", msg: "HubSpot: found company Northwind (120 employees, SaaS)" },
  { t: "00:02.118", level: "info", step: "score", msg: "Model claude-sonnet-5-5 → score 87/100 (budget fit, urgent timeline)" },
  { t: "00:02.120", level: "debug", step: "score", msg: "tokens in=1,842 out=312 · cost $0.0102" },
  { t: "00:03.904", level: "info", step: "calendar", msg: "Found 3 open slots Tue–Thu" },
  { t: "00:05.551", level: "info", step: "email", msg: "Sent booking email to jane@northwind.io" },
  { t: "00:05.602", level: "warn", step: "crm", msg: "HubSpot rate limit hit, retrying in 2s" },
  { t: "00:07.640", level: "info", step: "crm", msg: "Lead stage → Qualified" },
  { t: "00:07.641", level: "info", step: "done", msg: "Run complete · 18 credits" },
];

export const AGENT_GRAPH = {
  nodes: [
    { id: "trigger", type: "axion", position: { x: 0, y: 120 }, data: { kind: "trigger", label: "New lead", detail: "Webhook" } },
    { id: "enrich", type: "axion", position: { x: 210, y: 40 }, data: { kind: "tool", label: "Enrich", detail: "HubSpot" } },
    { id: "kb", type: "axion", position: { x: 210, y: 210 }, data: { kind: "memory", label: "Knowledge", detail: "pgvector · 1.2k chunks" } },
    { id: "llm", type: "axion", position: { x: 420, y: 120 }, data: { kind: "model", label: "Score lead", detail: "Claude Sonnet" } },
    { id: "branch", type: "axion", position: { x: 630, y: 120 }, data: { kind: "condition", label: "Score ≥ 70?", detail: "Condition" } },
    { id: "book", type: "axion", position: { x: 840, y: 30 }, data: { kind: "tool", label: "Book call", detail: "Google Calendar" } },
    { id: "nurture", type: "axion", position: { x: 840, y: 220 }, data: { kind: "tool", label: "Nurture email", detail: "Resend" } },
  ],
  edges: [
    { id: "e1", source: "trigger", target: "enrich" },
    { id: "e2", source: "trigger", target: "kb" },
    { id: "e3", source: "enrich", target: "llm" },
    { id: "e4", source: "kb", target: "llm" },
    { id: "e5", source: "llm", target: "branch" },
    { id: "e6", source: "branch", target: "book", label: "yes" },
    { id: "e7", source: "branch", target: "nurture", label: "no" },
  ],
};

export const PROJECTS = [
  { id: "kinetix-arch", name: "Kinetix Architecture", status: "live", framework: "Next.js", url: "kinetix-arch.com", repo: "axion/kinetix-arch", updated: "1 h ago" },
  { id: "landing-v2", name: "Axion Landing v2", status: "building", framework: "Next.js", url: "landing-v2-preview.axion.dev", repo: "axion/landing-v2", updated: "22 min ago" },
  { id: "aether-config", name: "Aether EV Configurator", status: "live", framework: "Next.js + Three.js", url: "aether.drive", repo: "axion/aether-config", updated: "2 days ago" },
  { id: "pulseflow", name: "PulseFlow Marketing", status: "draft", framework: "Next.js", url: "—", repo: "—", updated: "Nov 20" },
];

export const PROJECT_FILES: Record<string, string> = {
  "app/page.tsx": `import { Hero } from "@/components/hero";
import { Features } from "@/components/features";

export default function Home() {
  return (
    <main>
      <Hero
        title="Architecture you can walk through"
        subtitle="Explore every project in real-time 3D."
      />
      <Features />
    </main>
  );
}
`,
  "components/hero.tsx": `export function Hero({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <section className="min-h-screen grid place-items-center bg-black text-white">
      <div className="text-center">
        <h1 className="text-6xl font-semibold tracking-tight">{title}</h1>
        <p className="mt-4 text-lg text-zinc-400">{subtitle}</p>
      </div>
    </section>
  );
}
`,
  "tailwind.config.ts": `export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: { extend: { colors: { brand: "#00E5D1" } } },
};
`,
};

export const TEMPLATES = [
  { id: "t1", kind: "agent", name: "Lead Qualifier", description: "Score and route inbound leads, book calls.", uses: 1240 },
  { id: "t2", kind: "agent", name: "Support Concierge", description: "RAG answers with citations + Slack escalation.", uses: 980 },
  { id: "t3", kind: "agent", name: "PR Reviewer", description: "Reviews GitHub pull requests and suggests fixes.", uses: 610 },
  { id: "t4", kind: "agent", name: "Meeting Notes → Tasks", description: "Turns transcripts into tasks and follow-up emails.", uses: 455 },
  { id: "t5", kind: "website", name: "3D Product Launch", description: "Three.js hero, scroll story, waitlist.", uses: 820 },
  { id: "t6", kind: "website", name: "SaaS Marketing Site", description: "Pricing, docs, blog and changelog.", uses: 1310 },
  { id: "t7", kind: "website", name: "Agency Portfolio", description: "Case studies with parallax and filters.", uses: 540 },
  { id: "t8", kind: "website", name: "Local Business", description: "Bookings, reviews, maps and SEO.", uses: 760 },
];

export const INTEGRATION_STATUS = [
  { id: "github", name: "GitHub", connected: true, detail: "axion-studio · 14 repos" },
  { id: "anthropic", name: "Claude (Anthropic)", connected: true, detail: "Platform credits" },
  { id: "google", name: "Gemini (Google)", connected: true, detail: "Platform credits" },
  { id: "openai", name: "OpenAI", connected: false, detail: "Use platform credits or add your key" },
  { id: "figma", name: "Figma", connected: false, detail: "Import frames and assets" },
  { id: "vercel", name: "Vercel", connected: true, detail: "Team: axion" },
  { id: "slack", name: "Slack", connected: true, detail: "#agent-runs" },
  { id: "hubspot", name: "HubSpot", connected: false, detail: "Sync leads and contacts" },
];

export const CAMPAIGNS = [
  { id: "m1", name: "Black Friday 3D", status: "running", channels: ["Email", "LinkedIn"], reach: 4210, ctr: 6.8, conversions: 112 },
  { id: "m2", name: "AI Agents webinar", status: "scheduled", channels: ["Email", "X"], reach: 0, ctr: 0, conversions: 0 },
  { id: "m3", name: "Case study: Vanguard Legal", status: "done", channels: ["Blog", "LinkedIn"], reach: 18_900, ctr: 3.1, conversions: 64 },
];

export const FILES = [
  { id: "f1", name: "Brand guidelines.pdf", size: "4.2 MB", chunks: 86, indexed: true, uploaded: "Nov 12" },
  { id: "f2", name: "Pricing FAQ.md", size: "18 KB", chunks: 12, indexed: true, uploaded: "Nov 18" },
  { id: "f3", name: "Support macros.csv", size: "240 KB", chunks: 310, indexed: true, uploaded: "Nov 21" },
  { id: "f4", name: "Q4 roadmap.docx", size: "1.1 MB", chunks: 0, indexed: false, uploaded: "Just now" },
];

export const TEAM_MEMBERS = [
  { id: "u1", name: "Nigel Noori", email: "nigel@axionassist.com", role: "owner", joined: "Sep 2026" },
  { id: "u2", name: "Maya Chen", email: "maya@axionassist.com", role: "admin", joined: "Nov 2026" },
  { id: "u3", name: "Omar Haddad", email: "omar@axionassist.com", role: "member", joined: "Nov 2026" },
];

export const INVOICES = [
  { id: "in_1Q", date: "Nov 1, 2026", amount: "$99.00", status: "paid" },
  { id: "in_1P", date: "Oct 15, 2026", amount: "$65.00", status: "paid", note: "50k credit pack" },
  { id: "in_1O", date: "Oct 1, 2026", amount: "$99.00", status: "paid" },
];

export const API_KEYS = [
  { id: "k1", name: "Production website", prefix: "ax_live_3f9a", created: "Oct 2, 2026", lastUsed: "2 min ago" },
  { id: "k2", name: "Zapier", prefix: "ax_live_b21c", created: "Nov 9, 2026", lastUsed: "Yesterday" },
];

export const NOTIFICATIONS = [
  { id: "n1", title: "Site Builder needs approval", body: "Merge PR #128 into main?", time: "9 min ago", unread: true },
  { id: "n2", title: "Lead Qualifier run failed", body: "HubSpot token expired — reconnect HubSpot.", time: "48 min ago", unread: true },
  { id: "n3", title: "80% of monthly credits used", body: "Top up or upgrade to avoid pauses.", time: "Yesterday", unread: false },
  { id: "n4", title: "Maya Chen accepted your invite", body: "", time: "Nov 26", unread: false },
];

export const TICKETS = [
  { id: "T-1042", subject: "Custom domain SSL pending", status: "pending", updated: "2 h ago" },
  { id: "T-1031", subject: "How do I export agent logs?", status: "resolved", updated: "Nov 22" },
];

/* ---------------- Admin ---------------- */

export const ADMIN_STATS = [
  { label: "MRR", value: "$18,420", delta: "+12%" },
  { label: "Active workspaces", value: "286", delta: "+31" },
  { label: "AI cost (30d)", value: "$3,912", delta: "21% of revenue" },
  { label: "Signups (7d)", value: "74", delta: "+9%" },
];

export const ADMIN_USERS = [
  { id: "u1", name: "Nigel Noori", email: "nigel@axionassist.com", plan: "pro", workspaces: 2, status: "active", joined: "Sep 2026" },
  { id: "u4", name: "Lena Park", email: "lena@brightloop.co", plan: "agency", workspaces: 6, status: "active", joined: "Oct 2026" },
  { id: "u5", name: "Diego Alvarez", email: "diego@fernhill.dev", plan: "starter", workspaces: 1, status: "active", joined: "Nov 2026" },
  { id: "u6", name: "spam-bot-12", email: "x9@tempmail.io", plan: "free", workspaces: 1, status: "suspended", joined: "Nov 2026" },
];

export const LEADS = [
  { id: "AX-418230", name: "Jane Doe", email: "jane@northwind.io", company: "Northwind", service: "AI Agents", budget: "$25k – $50k", status: "new", source: "contact_form", date: "Today" },
  { id: "AX-417902", name: "Sam Patel", email: "sam@helio.health", company: "Helio Health", service: "Web Development", budget: "$50k – $100k", status: "contacted", source: "ai_chat", date: "Yesterday" },
  { id: "AX-417655", name: "Ava Martin", email: "ava@martinlaw.ca", company: "Martin Law", service: "AI Agents", budget: "$10k – $25k", status: "qualified", source: "contact_form", date: "Nov 26" },
];
