# Axion Assist

Web & AI agent studio + platform. Marketing site with a real-time 3D scroll story, a full user dashboard (AI chat, agents, website projects, marketing hub, analytics, billing) and an admin panel — built to run on your own VPS in Canada.

## Stack

| Layer | Tech |
|---|---|
| Web app | Next.js 16 (App Router) · React 19 · TypeScript (strict) |
| UI | Tailwind CSS v4 · Motion · Three.js · lucide-react |
| Fonts | Space Grotesk (headings) · Inter (body) · JetBrains Mono (code) — self-hosted |
| AI | Vercel AI SDK v7 — Claude, Gemini, OpenAI behind one provider layer |
| Agents | Python FastAPI service (`apps/agents`) · Redis pub/sub · SSE live logs |
| Data | PostgreSQL 17 + pgvector · Drizzle ORM · PgBouncer · Redis |
| Auth | Auth.js v5 (GitHub, Google, email magic link) · workspaces + roles |
| Billing | Stripe subscriptions + AI credit packs (CAD) |
| Infra | Docker Compose on one VPS · Caddy (auto HTTPS) · pgBackRest → B2/R2 · GitHub Actions |

## Repo layout

```
apps/
  web/        Next.js — marketing site, auth, dashboard, admin, API routes
  agents/     FastAPI — executes agent runs, streams logs
packages/
  db/         Drizzle schema, SQL migrations, migrate script
infra/        docker-compose (prod + dev), Postgres/pgBackRest config, Caddy, scripts
docs/         VPS_SETUP.md, RESTORE.md
```

## Quick start (local)

```bash
pnpm install
pnpm dev                     # http://localhost:3000 — runs in DEMO MODE with sample data
```

Demo mode lets you click through every page (including `/dashboard` and `/admin`) with no database or keys. Add **one** AI key (`ANTHROPIC_API_KEY`, `GOOGLE_GENERATIVE_AI_API_KEY` or `OPENAI_API_KEY`) to `apps/web/.env.local` and the website chatbot, dashboard chat and content generator become live.

### Going live locally

```bash
cp .env.example apps/web/.env.local     # fill AUTH_SECRET, DATABASE_URL, provider keys…
pnpm infra:up                           # Postgres + pgvector + Redis in Docker
pnpm db:migrate
pnpm dev
```

## What's real vs. sample data

| Area | Status |
|---|---|
| Marketing site (≈30 pages), SEO, sitemap, OG image, cookie consent | ✅ complete |
| 3D scroll-story hero, parallax, 3D dashboard preview | ✅ complete (WebGL fallback + reduced-motion) |
| Website AI chatbot, contact/quote → leads + email | ✅ live with an AI key / DB / Resend |
| Auth (GitHub, Google, magic link), onboarding, invites, roles | ✅ wired — needs `AUTH_*` + DB |
| Dashboard AI chat (streaming, model picker, credit metering) | ✅ live with an AI key |
| Marketing Hub content generator | ✅ live with an AI key |
| Stripe checkout, portal, webhooks, credit ledger | ✅ wired — needs Stripe keys + price ids |
| Agent builder (React Flow), runs, live log streaming | UI complete · runner is a first version (`apps/agents/app/runner.py`) |
| Project editor (Monaco + preview), GitHub push, deploy | UI complete · GitHub App + deploy calls are TODOs |
| Dashboard lists (agents, projects, files, analytics…) | read sample data from `src/lib/demo-data.ts` — swap for DB queries |

## Deploy

See **[docs/VPS_SETUP.md](docs/VPS_SETUP.md)** — server hardening, Docker Compose, backups, monitoring and CI/CD.
