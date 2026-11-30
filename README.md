<div align="center">

<img src="apps/web/public/icon.svg" width="72" alt="Axion Assist logo" />

# Axion Assist

**3D websites, full-stack platforms and autonomous AI agents, plus a platform where clients can build their own.**

Next.js 16 · React 19 · TypeScript · Three.js · Tailwind CSS v4 · PostgreSQL + pgvector · Claude / Gemini / GPT · FastAPI · Docker on a Canadian VPS

<img src="docs/screenshots/hero-scroll.gif" width="720" alt="Scrolling through the 3D hero: the Axion logo splits, orbits and re-locks across three chapters" />

</div>

---

## Contents

1. [What this is](#what-this-is)
2. [Tour of the website](#tour-of-the-website)
3. [Tour of the platform (dashboard)](#tour-of-the-platform-dashboard)
4. [Admin panel](#admin-panel)
5. [Every page that exists](#every-page-that-exists)
6. [Languages, frameworks & platforms, and where each is used](#languages-frameworks--platforms-and-where-each-is-used)
7. [Design system](#design-system)
8. [Architecture](#architecture)
9. [Project structure](#project-structure)
10. [Getting started](#getting-started)
11. [Environment variables](#environment-variables)
12. [Deployment (own VPS)](#deployment-own-vps)
13. [What's live vs. sample data](#whats-live-vs-sample-data)
14. [Timeline](#timeline)
15. [Roadmap](#roadmap)

---

## What this is

Axion Assist is two products in one codebase:

| | What it is | Who it's for |
|---|---|---|
| **Marketing website** | The studio's public site: services, case studies, pricing, blog, docs, and a live AI sales agent that estimates projects and captures leads. | Prospective clients |
| **The Axion platform** | A logged-in workspace: chat with Claude/Gemini/GPT, build AI agents on a visual canvas, generate and edit websites, run marketing campaigns, track analytics, manage team and billing. | Clients and the studio team |

Everything runs on **one VPS in Canada** (Docker Compose), so customer data stays in Canada.

> **Demo mode:** with no database or auth configured, every page, including `/dashboard` and `/admin`, works on realistic sample data. That's how the screenshots below were taken.

---

## Tour of the website

### 1. 3D scroll-story hero

<img src="docs/screenshots/01-hero.jpg" alt="Home page hero with headline and 3D logo" />

The first screen shows the headline, two calls to action (**Launch Your Project** and **Try Live AI Demo**) and the Axion logo rebuilt as a **real-time 3D object** in Three.js. The logo's two arches are 3D tubes that follow your mouse.

As you scroll, the hero stays pinned and plays a story in three chapters, while giant outlined words (BUILD · AUTOMATE · GROW) slide past at a different depth for a parallax effect:

| Build | Automate | Grow → finale |
|---|---|---|
| <img src="docs/screenshots/02-hero-build.jpg" alt="Build chapter" /> | <img src="docs/screenshots/03-hero-automate.jpg" alt="Automate chapter" /> | <img src="docs/screenshots/04-hero-finale.jpg" alt="Finale" /> |
| Arches split apart and a wireframe twin appears: *"Websites that feel alive."* | Arches orbit inside expanding "agent rings", particles warp, and an agent log types itself out: *"Agents that work while you sleep."* | Arches rise and lock back together, then the CTA *"Let's build what's next."* |

**Built for every device:**
- On mobile the logo moves above the text, and the chapter cards sit at the bottom of the screen.
- Devices without WebGL get an animated SVG logo instead.
- Visitors who turn on *reduced motion* get a calm, static hero.
- Rendering pauses when the hero is off-screen to save battery.

📁 `apps/web/src/components/hero/AxionHero.tsx` (layout and scroll choreography) · `axionScene.ts` (the Three.js scene)

### 2. Home page sections

<img src="docs/screenshots/05-home-work.jpg" alt="Selected work section" />

Below the hero (ported from the original landing page and extended):

- **Tech marquee**: an endless strip of the tools we build with.
- **What we build**: six capability cards with a 3D tilt-on-hover effect.
- **Live AI sandbox**: one-click prompts that open the AI chat drawer.
- **Selected work**: filterable case-study cards (3D & Parallax / AI Agents / Business & SaaS).
- **3D & Motion playground**: an interactive demo strip.
- **Process**: a four-step timeline.
- **The Studio**: animated counters and parallax photography.
- **Platform preview**: a dashboard mock-up that tilts up from the floor in 3D as you scroll, with floating cards on separate parallax layers.
- **Pricing, testimonials, global reach** (an interactive globe), **insights** and a **closing call to action**.

### 3. Light & dark mode, mobile

| Light mode | Mobile |
|---|---|
| <img src="docs/screenshots/06-light-mode.jpg" alt="Light mode" /> | <img src="docs/screenshots/07-mobile.jpg" alt="Mobile layouts" /> |

The sun/moon button in the header switches themes. The choice is remembered, and there's no flash of the wrong theme on load. Every page is mobile-first and tested at 375, 768, 1024 and 1440 px.

### 4. Marketing pages

| Services | Case study |
|---|---|
| <img src="docs/screenshots/10-services.jpg" alt="Services page" /> | <img src="docs/screenshots/11-case-study.jpg" alt="Case study" /> |
| An overview plus 4 detail pages (Web Development, AI Agents, Design, Marketing), each with outcomes, capabilities, process, tech stack, related work and an FAQ (with FAQ structured data for Google). | Challenge → solution → results, a client quote, the stack, and a parallax hero image. |

| Pricing | Blog post |
|---|---|
| <img src="docs/screenshots/12-pricing.jpg" alt="Pricing page" /> | <img src="docs/screenshots/13-blog-post.jpg" alt="Blog post" /> |
| Platform plans with a **monthly/yearly toggle**, AI credit packs, done-for-you studio packages, and a pricing FAQ. All prices in CAD. | Blog posts are **MDX files**: write Markdown, and it's published with SEO metadata and article structured data. |

| About | Contact |
|---|---|
| <img src="docs/screenshots/14-about.jpg" alt="About page" /> | <img src="docs/screenshots/15-contact.jpg" alt="Contact page" /> |
| Story, values and team. | A project brief form that saves a **lead** and emails both you and the client, plus an optional Cal.com booking embed. |

**Site-wide features:**
- **AI chat bubble** (bottom right) that talks to Claude, Gemini or GPT.
- **Start a Project** quote pop-up.
- Newsletter sign-up.
- **Cookie consent**: analytics only load after "Accept all".
- Generated sitemap, robots.txt and Open Graph share image.
- Branded 404 and 500 pages.

---

## Tour of the platform (dashboard)

### Sign-in & onboarding

<img src="docs/screenshots/20-login.jpg" alt="Login page" />

- **Sign-in options:** GitHub, Google, or a passwordless email magic link, via Auth.js.
- **Onboarding:** new users go through 4 steps (about you → goals → connect GitHub → choose a plan), which creates their workspace and grants 500 free AI credits.
- **Invites:** team invites use secure, expiring links.

### Overview

<img src="docs/screenshots/21-dashboard.jpg" alt="Dashboard overview" />

- **The page:** key stats, AI credits used per day, usage by model, agent status and recent activity.
- **The layout around it:**
  - a collapsible sidebar that becomes a drawer on mobile
  - a **⌘K command palette** to jump to any page or action
  - a notifications bell, theme switch, account menu, and a credit meter

### AI Chat

<img src="docs/screenshots/22-ai-chat.jpg" alt="AI chat" />

- **Streaming answers** with a **model picker** (Claude Sonnet / Claude Haiku / Gemini Flash / GPT).
- **Rich formatting:** Markdown with syntax-highlighted code blocks and copy buttons.
- **Conversations:** a history sidebar and starter prompts.
- **Cost control:** every message is metered in AI credits and rate-limited.

### Agents: visual builder and live logs

| Agent builder | Agent detail & live logs |
|---|---|
| <img src="docs/screenshots/23-agent-builder.jpg" alt="Agent builder" /> | <img src="docs/screenshots/24-agent-logs.jpg" alt="Agent logs" /> |
| A drag-and-drop canvas built with **React Flow**. Add triggers, models, tools (GitHub, email, Slack, MCP servers), memory and conditions; connect them; edit each step in the inspector; **Test run**; **Publish**. | Status, runs, success rate and configuration, plus a **live log terminal** streamed over Server-Sent Events from the Python agents service, and a run history. |

### Projects, Marketing Hub, Analytics

| Marketing Hub | Analytics |
|---|---|
| <img src="docs/screenshots/25-marketing-hub.jpg" alt="Marketing hub" /> | <img src="docs/screenshots/26-analytics.jpg" alt="Analytics" /> |
| Campaign stats and table, plus an **AI content generator** for social posts, emails, blog outlines, ads and landing copy, with tone control. | Visitors, conversions, agent runs and runs per agent (Recharts, light and dark aware). |

- **Projects:** a website builder with a **Monaco code editor** (the editor used in VS Code), a file tree, **edit with AI**, a desktop/tablet/mobile preview, **Push to GitHub** and **Deploy**.
- **Templates:** starter agents and websites.
- **Integrations:** connect GitHub, Claude, Gemini, OpenAI, Figma, Vercel, Slack and HubSpot. Tokens are encrypted with AES-256-GCM.
- **Files & Knowledge:** uploads are chunked and embedded into pgvector so chat and agents can cite your documents.
- **Team:** invite members and manage roles.
- **Billing:** plan, credit balance, credit packs and invoices, using Stripe Checkout and the Customer Portal.
- **API Keys:** create and revoke keys. Keys are stored hashed and shown only once.
- **Notifications, Support** (tickets) and **Settings** (profile, workspace, email preferences, 2FA, data export and deletion).

---

## Admin panel

<img src="docs/screenshots/30-admin.jpg" alt="Admin overview" />

Only for users with the `superadmin` role:

- **Overview:** MRR, active workspaces, **AI cost vs. revenue**, signups.
- **Users:** search, suspend, and impersonate (every impersonation is audit-logged).
- **Agents & projects:** moderation.
- **Leads:** every contact form, quote and AI-chat lead, read live from the database.
- **Support tickets** from all workspaces.

---

## Every page that exists

**64 routes** in total.

<details>
<summary><b>Marketing site (public): 30 pages</b></summary>

| Route | Page |
|---|---|
| `/` | Home: 3D scroll-story hero + all sections |
| `/services` | Services overview |
| `/services/web-development` · `/ai-agents` · `/design` · `/marketing` | Service detail pages |
| `/work` | All case studies |
| `/work/aether-ev` · `/vanguard-legal` · `/kinetix-arch` · `/pulseflow-saas` | Case studies |
| `/pricing` | Platform plans, credit packs, studio packages, FAQ |
| `/about` | Story, values, team |
| `/blog` + 3 posts | MDX blog |
| `/docs` + 4 guides | Help center (getting started, credits, integrations, API) |
| `/integrations` | Supported integrations by category |
| `/contact` | Project brief form + booking |
| `/careers` | Open roles |
| `/changelog` | Product updates |
| `/privacy` · `/terms` · `/cookies` | Legal templates (have a lawyer review) |
| `404` / `500` | Branded error pages |
| `/sitemap.xml` · `/robots.txt` · `/opengraph-image` | SEO |

</details>

<details>
<summary><b>Auth: 6 pages</b></summary>

`/login` · `/signup` · `/forgot-password` · `/verify-email` · `/onboarding` · `/invite/[token]`

</details>

<details>
<summary><b>Dashboard: 18 pages (+ detail pages)</b></summary>

`/dashboard` (overview) · `/chat` · `/agents` · `/agents/new` · `/agents/[id]` · `/agents/[id]/builder` · `/projects` · `/projects/[id]` · `/templates` · `/integrations` · `/marketing` · `/analytics` · `/files` · `/team` · `/billing` · `/api-keys` · `/notifications` · `/support` · `/settings`

</details>

<details>
<summary><b>Admin: 5 pages</b></summary>

`/admin` · `/admin/users` · `/admin/moderation` · `/admin/leads` · `/admin/tickets`

</details>

<details>
<summary><b>API routes</b></summary>

| Route | Purpose |
|---|---|
| `POST /api/ai-agent` | Public website chatbot (sales agent) |
| `POST /api/chat` | Dashboard chat: streaming, multi-model, credit-metered |
| `POST /api/generate` | Marketing Hub content generator |
| `GET /api/models` | Which AI models are configured |
| `POST /api/inquiry` · `/api/newsletter` | Leads & newsletter (database + email) |
| `GET/POST /api/auth/*` | Auth.js |
| `POST /api/stripe/checkout` · `/portal` · `/webhook` | Billing (verified, idempotent webhooks) |
| `POST /api/agents/[id]/runs` | Start an agent run (hands off to the Python service) |
| `GET /api/runs/[runId]/stream` | Live run logs (Server-Sent Events) |
| `GET /api/integrations/[provider]/install` | Connect an integration |
| `GET /api/health` | Health check for Docker, Caddy and deploys |

</details>

---

## Languages, frameworks & platforms, and where each is used

| Technology | Where it's used | Why |
|---|---|---|
| **TypeScript** (strict) | All of `apps/web` and `packages/db` | One typed language for frontend, backend and database code |
| **Python 3.13** | `apps/agents` | Best ecosystem for AI agents (LangGraph, provider SDKs) |
| **SQL** | `packages/db/migrations`, `infra/postgres` | Generated from the Drizzle schema |
| **Next.js 16** (App Router, Server Components, Server Actions) | `apps/web` | Marketing site (static, SEO), dashboard, API routes and auth in one app |
| **React 19** | All UI | Components, `useActionState`, streaming |
| **Tailwind CSS v4** | All styling (`src/app/globals.css`) | Responsive by default, light and dark tokens |
| **Motion** (Framer Motion) | Scroll animations, parallax, page reveals | `useScroll` / `useTransform` drive the hero story |
| **Three.js** | 3D hero logo, globe | Real-time WebGL |
| **lucide-react** | Icons everywhere | |
| **Vercel AI SDK v7** + `@ai-sdk/anthropic`, `google`, `openai` | `src/lib/ai/*`, `/api/chat`, `/api/ai-agent`, `/api/generate` | One interface for Claude, Gemini and GPT, with streaming |
| **React Flow** (`@xyflow/react`) | Agent builder | Node-and-edge canvas |
| **Monaco Editor** | Project code editor | The same editor as VS Code |
| **Recharts** | Dashboard and admin charts | |
| **MDX** (`@next/mdx`) | Blog, docs, changelog, legal pages | Write content as Markdown files |
| **Auth.js v5** (NextAuth) + Drizzle adapter | `src/lib/auth/*` | GitHub, Google and magic-link sign-in, database sessions |
| **Drizzle ORM** | `packages/db` | Type-safe schema, queries and migrations |
| **PostgreSQL 17 + pgvector** | Main database (self-hosted) | Relational data + vector search for AI memory/RAG |
| **PgBouncer** | Between the app and Postgres | Connection pooling |
| **Redis** | Queues, pub/sub for live logs, rate limits | |
| **Stripe** | Subscriptions, credit packs, invoices | CAD pricing, tax, Customer Portal |
| **Resend** | Magic links, lead notifications, receipts | |
| **Zod** | Every API input and env var | Runtime validation |
| **FastAPI** + `sse-starlette` | `apps/agents` | Runs agent graphs, streams logs |
| **Anthropic / Google GenAI / OpenAI SDKs** | `apps/agents/app/models.py` | Model calls inside agent runs |
| **Docker Compose** | `infra/docker-compose.yml` | Whole stack on one VPS |
| **Caddy** | Reverse proxy | Automatic HTTPS (Let's Encrypt) |
| **pgBackRest** | Postgres backups | Encrypted, off-site, point-in-time recovery |
| **GitHub Actions** | `.github/workflows` | CI (typecheck + build) and deploy over SSH |
| **Turborepo + pnpm** | Repo root | Monorepo task running and caching |

---

## Design system

**Fonts** (self-hosted with `next/font/local`, no calls to Google; files in `apps/web/src/fonts`, SIL OFL licence):

| Role | Font | Tailwind class |
|---|---|---|
| Headings | **Space Grotesk** | `font-heading` |
| Body & UI | **Inter** | `font-sans` (default) |
| Code, logs, labels | **JetBrains Mono** | `font-mono` |

**Colors:**

| Token | Hex | Use |
|---|---|---|
| Electric turquoise | `#00E5D1` | Brand accent, primary buttons, dark-mode highlights |
| Deep teal | `#008A7E` | Light-mode accent text |
| Glow | `#5CFFF0` | Gradients, hovers |
| Ink | `#0B1215` | Light-mode text, logo ink arch |
| Obsidian | `#070709` | Dark-mode background |
| Charcoal / Hairline | `#111116` / `#22222C` | Dark surfaces and borders |
| Mist / Line | `#F5F8F8` / `#D5E1E3` | Light-mode background and borders |

**Logo:** the two-arch mark is an SVG component (`src/components/brand/AxionLogo.tsx`). The ink arch follows the theme (black in light mode, white in dark mode) and the turquoise arch has a gradient.

---

## Architecture

```mermaid
flowchart LR
  user([Visitor / client]) -->|HTTPS| caddy[Caddy<br/>auto HTTPS]
  caddy --> web[Next.js app<br/>site · dashboard · API]
  web -->|SQL via| pgb[PgBouncer] --> pg[(PostgreSQL 17<br/>+ pgvector)]
  web --> redis[(Redis)]
  web -->|start run| agents[Agents service<br/>FastAPI · Python]
  agents --> pgb
  agents -->|logs pub/sub| redis
  redis -->|SSE live logs| web
  web & agents --> llm{{Claude · Gemini · GPT}}
  web --> stripe{{Stripe}} & resend{{Resend}} & gh{{GitHub App}}
  pg -->|WAL + nightly| backup[(pgBackRest →<br/>Backblaze B2 / R2)]
```

**Security:**
- Only Caddy is exposed to the internet. Postgres, PgBouncer and Redis stay on the private Docker network.
- Every dashboard query is scoped to the user's workspace and role (`src/lib/auth/session.ts`).
- Integration tokens are encrypted (AES-256-GCM) and API keys are stored hashed.
- Stripe webhooks are signature-checked and idempotent.
- Public endpoints are rate-limited.

---

## Project structure

```
axion-assist/
├─ apps/
│  ├─ web/                        Next.js app
│  │  └─ src/
│  │     ├─ app/
│  │     │  ├─ (marketing)/       public site pages
│  │     │  ├─ (auth)/            login, signup, onboarding, invites
│  │     │  ├─ (dashboard)/       /dashboard/*
│  │     │  ├─ (admin)/           /admin/*
│  │     │  └─ api/               route handlers
│  │     ├─ components/
│  │     │  ├─ hero/              3D scroll story (Three.js)
│  │     │  ├─ marketing/         home sections (from the original landing page)
│  │     │  ├─ site/              header, footer, shared page parts
│  │     │  ├─ dashboard/         shell, chat, agent builder, editor, charts
│  │     │  └─ brand/             Axion logo
│  │     ├─ content/              MDX blog, docs, changelog
│  │     ├─ data/                 marketing copy & showcase data
│  │     ├─ lib/                  ai, auth, billing, stripe, crypto, demo data
│  │     └─ fonts/                self-hosted fonts
│  └─ agents/                     Python FastAPI agent runtime
├─ packages/db/                   Drizzle schema, migrations, migrate script
├─ infra/                         docker-compose, Postgres, pgBackRest, Caddy, scripts
├─ docs/                          VPS_SETUP.md, RESTORE.md, screenshots/
└─ .github/workflows/             ci.yml, deploy.yml
```

---

## Getting started

**Requirements:** Node.js 22+, pnpm 10+, and Docker (only to run Postgres and Redis locally). Python 3.13 is needed only if you work on `apps/agents`.

```bash
git clone https://github.com/NigelNoori/AxionAssist.git
cd AxionAssist
pnpm install
pnpm dev            # → http://localhost:3000  (demo mode, no keys needed)
```

**Turn on live AI:** copy `.env.example` to `apps/web/.env.local` and add one of `ANTHROPIC_API_KEY`, `GOOGLE_GENERATIVE_AI_API_KEY` or `OPENAI_API_KEY`.

**Go fully live locally:**

```bash
pnpm infra:up       # Postgres + pgvector + Redis in Docker
pnpm db:migrate     # create tables
# set AUTH_SECRET, DATABASE_URL, AUTH_GITHUB_*/AUTH_GOOGLE_*, RESEND_API_KEY in apps/web/.env.local
pnpm dev
```

**Useful scripts:**

| Command | What it does |
|---|---|
| `pnpm dev` | Run everything in dev mode |
| `pnpm build` | Production build |
| `pnpm typecheck` | TypeScript check |
| `pnpm db:generate` | Create a migration after editing `packages/db/src/schema.ts` |
| `pnpm db:migrate` | Apply migrations |
| `pnpm db:studio` | Browse the database in Drizzle Studio |
| `pnpm infra:up` / `infra:down` | Start/stop local Postgres + Redis |

---

## Environment variables

All variables are documented in [`.env.example`](.env.example). The main groups:

| Group | Variables | Needed for |
|---|---|---|
| App | `NEXT_PUBLIC_APP_URL`, `DEMO_MODE` | Always |
| Database | `DATABASE_URL`, `DATABASE_DIRECT_URL`, `REDIS_URL` | Real data |
| Auth | `AUTH_SECRET`, `AUTH_GITHUB_ID/SECRET`, `AUTH_GOOGLE_ID/SECRET` | Sign-in |
| Email | `RESEND_API_KEY`, `EMAIL_FROM`, `LEADS_NOTIFY_EMAIL` | Magic links, lead emails |
| AI | `ANTHROPIC_API_KEY`, `GOOGLE_GENERATIVE_AI_API_KEY`, `OPENAI_API_KEY`, `AXION_MODEL_*` | Chat, agents, generator |
| Security | `ENCRYPTION_KEY` | Integration tokens |
| Agents | `AGENTS_SERVICE_URL`, `AGENTS_SERVICE_TOKEN` | Agent runs |
| Billing | `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `STRIPE_PRICE_*` | Payments |
| GitHub App | `GITHUB_APP_SLUG/ID/PRIVATE_KEY` | Push code / PRs |
| Booking | `NEXT_PUBLIC_CAL_LINK` | Cal.com embed on `/contact` |

Never commit real `.env` files; `.gitignore` already blocks them.

---

## Deployment (own VPS)

Target: **Ubuntu 24.04 LTS in a Canadian data centre** (e.g. OVHcloud Beauharnois, DigitalOcean/Vultr Toronto), starting at **4 vCPU · 16 GB RAM · NVMe**.

1. Harden the server (SSH keys only, UFW firewall, Fail2ban, automatic updates) and install Docker.
2. Clone to `/opt/axion` and fill in `infra/.env`.
3. Run `docker compose up -d --build`, then `./scripts/backup-init.sh` and the migrations.
4. Add the nightly backup cron job.
5. Push to `main` → GitHub Actions builds the images, deploys over SSH and runs a health check.

Full guide: **[docs/VPS_SETUP.md](docs/VPS_SETUP.md)** · Restores: **[docs/RESTORE.md](docs/RESTORE.md)**

---

## What's live vs. sample data

| Area | Status |
|---|---|
| Marketing site, SEO, cookie consent, 3D hero, parallax | ✅ Complete |
| Website AI chatbot, contact/quote → leads + email | ✅ Live once an AI key / DB / Resend is set |
| Auth, onboarding, invites, roles | ✅ Wired: needs `AUTH_*` + DB |
| Dashboard AI chat, Marketing Hub generator | ✅ Live with an AI key |
| Stripe checkout, portal, webhooks, credit ledger | ✅ Wired: needs Stripe keys + price ids |
| Agent builder, runs, live log streaming | UI complete · runner is a first version (`apps/agents/app/runner.py`) |
| Project editor, GitHub push, deploy | UI complete · GitHub App + deploy calls are TODO |
| Dashboard lists (agents, projects, files, analytics…) | Sample data from `src/lib/demo-data.ts`: swap for DB queries |

---

## Timeline

| Date | Milestone |
|---|---|
| **Nov 27, 2026** | First landing page created in Google AI Studio: Vite + React + Express, with a Three.js emblem and a Gemini-powered chat (commit `36b92b1`). |
| **Nov 29, 2026** | Planning: tech stack, page list, fonts (Space Grotesk + Inter + JetBrains Mono), own VPS in Canada with Postgres + pgvector. |
| **Nov 30, 2026** | Full rebuild on Next.js 16 + Turborepo (branch `feat/nextjs-platform`):<br/>• name fixed from "Axoin" to "Axion", logo recreated in SVG<br/>• new 3D scroll-story hero<br/>• ~30 marketing pages<br/>• auth, dashboard and admin<br/>• AI chat, agents service, Stripe, VPS infrastructure and docs |

---

## Roadmap

- [ ] Replace dashboard sample data with database queries
- [ ] GitHub App: real repo creation, commits and pull requests from agents and projects
- [ ] Deploy integration (Vercel API or own VPS) for generated sites
- [ ] OAuth for Figma, Slack and HubSpot
- [ ] LangGraph runner with human-approval steps; sandboxed code execution
- [ ] File uploads → object storage → embedding pipeline
- [ ] Password + 2FA option; Sentry and PostHog wiring
- [ ] Playwright end-to-end tests for sign-up, billing and agent runs

---

<div align="center">
<sub>Built in Edmonton, Alberta 🇨🇦 · © 2026 Axion Assist</sub>
</div>
