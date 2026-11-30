/**
 * Marketing content for service, integration, pricing, about and careers pages.
 * Edit copy here — pages render from this file.
 * TODO(content): replace placeholder team/careers details with real ones.
 */

export type ServiceSlug = "web-development" | "ai-agents" | "design" | "marketing";

export interface Service {
  slug: ServiceSlug;
  name: string;
  short: string;
  headline: string;
  intro: string;
  icon: "code" | "bot" | "pen" | "megaphone";
  outcomes: { value: string; label: string }[];
  offerings: { title: string; body: string }[];
  stack: string[];
  process: { title: string; body: string }[];
  faqs: { q: string; a: string }[];
  startingAt: string;
}

export const SERVICES: Service[] = [
  {
    slug: "web-development",
    name: "Web Development",
    short: "3D websites, web apps and SaaS platforms built on Next.js.",
    headline: "Websites and platforms engineered to perform",
    intro:
      "From cinematic 3D marketing sites to full SaaS products, we build fast, accessible, SEO-ready experiences on a modern TypeScript stack — and you own every line of code.",
    icon: "code",
    outcomes: [
      { value: "99+", label: "Lighthouse performance" },
      { value: "<1s", label: "Largest contentful paint" },
      { value: "3.4×", label: "Average conversion lift" },
    ],
    offerings: [
      { title: "3D & WebGL experiences", body: "Three.js scenes, product configurators and scroll-driven storytelling that run at 60fps on real devices." },
      { title: "Marketing websites", body: "Conversion-architected sites with a headless CMS, so your team can publish without a developer." },
      { title: "Web apps & SaaS", body: "Dashboards, portals and multi-tenant SaaS with auth, billing (Stripe) and role-based access." },
      { title: "E-commerce", body: "Headless storefronts with 3D product previews and frictionless checkout." },
      { title: "Performance & SEO", body: "Core Web Vitals tuning, structured data, sitemaps and technical SEO audits." },
      { title: "Care plans", body: "Monitoring, updates, backups and a monthly block of improvement hours." },
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Three.js", "PostgreSQL", "Stripe", "Vercel / VPS"],
    process: [
      { title: "Discovery", body: "Goals, audience, KPIs and a technical plan in week one." },
      { title: "Design", body: "Wireframes and high-fidelity UI with an interactive prototype." },
      { title: "Build", body: "Weekly preview links, so you see progress every Friday." },
      { title: "Launch & grow", body: "QA, performance budget, analytics and a 30-day hypercare window." },
    ],
    faqs: [
      { q: "Do I own the code?", a: "Yes. Full source code and design files transfer to you at the final milestone." },
      { q: "Can my team edit content?", a: "Yes. We set up a CMS (Sanity, Payload or MDX) and train your team." },
      { q: "Where is it hosted?", a: "Wherever you prefer — Vercel, your own VPS, or our managed Canadian hosting." },
    ],
    startingAt: "$18,000",
  },
  {
    slug: "ai-agents",
    name: "AI Agents",
    short: "Custom agents on Claude, Gemini and GPT that automate real work.",
    headline: "AI agents that work while you sleep",
    intro:
      "We design, build and operate autonomous agents that qualify leads, answer customers from your knowledge base, write and ship code, and run back-office workflows — with guardrails, logs and cost controls.",
    icon: "bot",
    outcomes: [
      { value: "24/7", label: "Always-on coverage" },
      { value: "18h", label: "Saved per week (avg.)" },
      { value: "<2s", label: "First response" },
    ],
    offerings: [
      { title: "Sales & lead agents", body: "Qualify inbound leads, enrich CRM records and book calls automatically." },
      { title: "Support & knowledge agents", body: "RAG assistants that answer from your docs, tickets and policies — with citations." },
      { title: "Developer agents", body: "Agents that open GitHub PRs, write tests and deploy previews." },
      { title: "Workflow automation", body: "Multi-step agents connected to Slack, email, HubSpot, Google Workspace and your APIs via MCP." },
      { title: "Voice agents", body: "Phone and web voice agents for intake, scheduling and FAQs." },
      { title: "Evaluation & monitoring", body: "Tracing, evals, cost dashboards and human-in-the-loop approvals." },
    ],
    stack: ["Claude", "Gemini", "OpenAI", "LangGraph", "MCP", "pgvector", "FastAPI", "Langfuse"],
    process: [
      { title: "Map the workflow", body: "We shadow the task and define success metrics and guardrails." },
      { title: "Prototype", body: "A working agent on your real data within two weeks." },
      { title: "Harden", body: "Evals, permissions, rate limits, logging and fallbacks." },
      { title: "Operate", body: "Monitoring, monthly tuning and model upgrades as they ship." },
    ],
    faqs: [
      { q: "Which model do you use?", a: "The best one for the job. Our platform is multi-model, so we can switch between Claude, Gemini and GPT without a rewrite." },
      { q: "Is my data used for training?", a: "No. We use API access with zero-retention options where available, and your data stays in your workspace." },
      { q: "What does it cost to run?", a: "We estimate monthly model costs up front and enforce credit limits so there are no surprises." },
    ],
    startingAt: "$12,000",
  },
  {
    slug: "design",
    name: "Design",
    short: "Brand identity, UI/UX and motion design systems.",
    headline: "Design that makes people stop scrolling",
    intro:
      "Brand identities, product UI and motion systems built as real design systems — documented, accessible and ready for engineering.",
    icon: "pen",
    outcomes: [
      { value: "AA", label: "WCAG contrast by default" },
      { value: "1", label: "Source of truth (tokens)" },
      { value: "2wk", label: "To first prototype" },
    ],
    offerings: [
      { title: "Brand identity", body: "Logo, typography, color and voice — with usage guidelines." },
      { title: "UI/UX design", body: "Research-backed flows, wireframes and high-fidelity interfaces in Figma." },
      { title: "Design systems", body: "Tokens, components and documentation shared between design and code." },
      { title: "Motion design", body: "Micro-interactions, scroll choreography and 3D art direction." },
      { title: "Prototyping", body: "Clickable prototypes for user testing and investor demos." },
      { title: "Accessibility audits", body: "WCAG reviews with prioritized fixes." },
    ],
    stack: ["Figma", "Spline", "Blender", "Framer Motion", "shadcn/ui", "Tailwind tokens"],
    process: [
      { title: "Research", body: "Stakeholder interviews, competitor and audience review." },
      { title: "Direction", body: "Two or three visual directions to react to." },
      { title: "System", body: "Tokens, components and key screens." },
      { title: "Handoff", body: "Documented Figma + code-ready tokens." },
    ],
    faqs: [
      { q: "Can you work with our existing brand?", a: "Yes — we can extend it into a full design system or refresh it." },
      { q: "Do we get the Figma files?", a: "Yes, organized and documented." },
    ],
    startingAt: "$6,000",
  },
  {
    slug: "marketing",
    name: "Marketing",
    short: "AI-assisted growth: content, campaigns, SEO and analytics.",
    headline: "Marketing that compounds",
    intro:
      "We combine strategy with AI-powered production to ship more campaigns, content and experiments — and measure what actually moves revenue.",
    icon: "megaphone",
    outcomes: [
      { value: "5×", label: "Content output" },
      { value: "+62%", label: "Organic traffic (6 mo. avg.)" },
      { value: "Weekly", label: "Experiment cadence" },
    ],
    offerings: [
      { title: "Growth strategy", body: "Positioning, funnel mapping and a 90-day growth plan." },
      { title: "SEO & content", body: "Topic clusters, briefs and AI-assisted articles edited by humans." },
      { title: "Paid campaigns", body: "Search and social ads with landing-page experiments." },
      { title: "Email & lifecycle", body: "Onboarding, nurture and win-back flows." },
      { title: "Social content", body: "Short-form posts and visuals generated and scheduled from the Marketing Hub." },
      { title: "Analytics", body: "Clean tracking, dashboards and attribution you can trust." },
    ],
    stack: ["PostHog", "Google Analytics", "HubSpot", "Resend", "Axion Marketing Hub"],
    process: [
      { title: "Audit", body: "Tracking, funnel and content audit." },
      { title: "Plan", body: "Prioritized experiments with expected impact." },
      { title: "Ship", body: "Weekly content and campaign releases." },
      { title: "Report", body: "Monthly results and next bets." },
    ],
    faqs: [
      { q: "Is the content written by AI?", a: "AI drafts, humans edit. Every piece is reviewed for accuracy and brand voice." },
      { q: "Do you do retainers?", a: "Yes — monthly growth retainers with a clear scope and reporting." },
    ],
    startingAt: "$3,500/mo",
  },
];

export const getService = (slug: string) => SERVICES.find((s) => s.slug === slug);

/* ------------------------------------------------------------------ */

export interface Integration {
  name: string;
  category: "AI models" | "Code & deploy" | "Design" | "Communication" | "Data & CRM" | "Payments";
  description: string;
  status: "available" | "beta" | "coming-soon";
}

export const INTEGRATIONS: Integration[] = [
  { name: "Claude (Anthropic)", category: "AI models", description: "Chat, agents and coding with Claude models.", status: "available" },
  { name: "Gemini (Google)", category: "AI models", description: "Fast multimodal models for chat and generation.", status: "available" },
  { name: "OpenAI", category: "AI models", description: "GPT models for chat, agents and embeddings.", status: "available" },
  { name: "GitHub", category: "Code & deploy", description: "Create repos, push code and open pull requests from agents.", status: "available" },
  { name: "Vercel", category: "Code & deploy", description: "One-click deploys and preview URLs for generated sites.", status: "beta" },
  { name: "Netlify", category: "Code & deploy", description: "Deploy static and Next.js sites.", status: "coming-soon" },
  { name: "Figma", category: "Design", description: "Import frames and assets into website projects.", status: "beta" },
  { name: "Slack", category: "Communication", description: "Agent run notifications and approvals in your channels.", status: "available" },
  { name: "Gmail & Google Workspace", category: "Communication", description: "Let agents draft emails and read shared docs.", status: "beta" },
  { name: "HubSpot", category: "Data & CRM", description: "Sync leads and enrich contacts automatically.", status: "beta" },
  { name: "PostgreSQL", category: "Data & CRM", description: "Connect agents to your own database (read-only by default).", status: "available" },
  { name: "Stripe", category: "Payments", description: "Subscriptions, invoices and usage-based billing.", status: "available" },
  { name: "MCP servers", category: "Code & deploy", description: "Plug any Model Context Protocol server into your agents.", status: "beta" },
];

/* ------------------------------------------------------------------ */

export interface PlatformPlan {
  id: "free" | "starter" | "pro" | "agency";
  name: string;
  monthly: number;
  yearly: number; // per month, billed yearly
  credits: string;
  tagline: string;
  features: string[];
  featured?: boolean;
  cta: string;
}

/** Self-serve platform plans (CAD). Stripe price ids live in env (see .env.example). */
export const PLATFORM_PLANS: PlatformPlan[] = [
  {
    id: "free",
    name: "Free",
    monthly: 0,
    yearly: 0,
    credits: "500 AI credits / mo",
    tagline: "Try the platform.",
    features: ["AI chat (Claude, Gemini, GPT)", "1 agent", "1 website project", "Community support"],
    cta: "Start free",
  },
  {
    id: "starter",
    name: "Starter",
    monthly: 29,
    yearly: 24,
    credits: "10,000 AI credits / mo",
    tagline: "For solo founders and freelancers.",
    features: ["Everything in Free", "5 agents", "5 projects + GitHub push", "File knowledge base (1 GB)", "Email support"],
    cta: "Choose Starter",
  },
  {
    id: "pro",
    name: "Pro",
    monthly: 99,
    yearly: 82,
    credits: "50,000 AI credits / mo",
    tagline: "For growing teams.",
    features: [
      "Everything in Starter",
      "Unlimited agents & projects",
      "Visual agent builder + MCP tools",
      "Marketing Hub",
      "Team (5 seats)",
      "Priority support",
    ],
    featured: true,
    cta: "Choose Pro",
  },
  {
    id: "agency",
    name: "Agency",
    monthly: 299,
    yearly: 249,
    credits: "200,000 AI credits / mo",
    tagline: "For agencies managing clients.",
    features: ["Everything in Pro", "Client workspaces", "White-label previews", "API access", "Team (20 seats)", "Dedicated success manager"],
    cta: "Choose Agency",
  },
];

export const CREDIT_PACKS = [
  { credits: 10_000, price: 15 },
  { credits: 50_000, price: 65 },
  { credits: 200_000, price: 220 },
];

export const PRICING_FAQS = [
  { q: "What is an AI credit?", a: "Credits measure AI usage. 1 credit ≈ $0.001 of model cost, so a typical chat message uses 2–20 credits and an agent run 10–200 depending on the model and task." },
  { q: "What happens if I run out?", a: "AI features pause until your plan renews or you buy a credit pack. Nothing else stops working." },
  { q: "Can I bring my own API keys?", a: "Yes, on Pro and Agency. Usage on your own keys doesn't consume credits." },
  { q: "Do you offer refunds?", a: "Monthly plans can be cancelled any time. Yearly plans are refundable within 14 days." },
  { q: "Where is my data stored?", a: "On our servers in Canada. AI requests are processed by the model provider you choose (Anthropic, Google or OpenAI)." },
  { q: "Are prices in CAD?", a: "Yes, all prices are in Canadian dollars, before applicable taxes." },
];

/* ------------------------------------------------------------------ */

export const VALUES = [
  { title: "Craft over templates", body: "Every pixel, shader and prompt is designed for your business, not copied from a kit." },
  { title: "Ownership", body: "You own your code, data and designs. No lock-in." },
  { title: "Measured results", body: "We agree on metrics before we start, and report on them after launch." },
  { title: "Responsible AI", body: "Guardrails, human approvals and transparent costs on every agent we ship." },
];

export const TEAM = [
  { name: "Nigel Noori", role: "Founder & Principal Engineer", bio: "Full-stack engineer focused on 3D web and AI agents." },
  { name: "Open role", role: "Senior Motion Designer", bio: "Join us — see Careers." },
  { name: "Open role", role: "AI Engineer", bio: "Join us — see Careers." },
];

export const JOBS = [
  {
    title: "Senior Full-Stack Engineer (Next.js / TypeScript)",
    location: "Remote · Canada",
    type: "Full-time",
    summary: "Build the Axion platform and flagship client sites.",
  },
  {
    title: "AI Engineer (Agents & RAG)",
    location: "Remote · Canada / US",
    type: "Full-time",
    summary: "Design agent runtimes, evals and tool integrations.",
  },
  {
    title: "Motion & 3D Designer",
    location: "Remote",
    type: "Contract",
    summary: "Art-direct WebGL scenes and scroll choreography.",
  },
];
