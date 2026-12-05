<div align="center">

<img src="apps/web/public/brand/oculon-mark.svg" width="120" alt="Oculon Studio logo" />

# Oculon Studio

*Vision in Motion. Intelligence at Work.*

**Websites and AI assistants (chat, phone & text, Google reviews) for Calgary small businesses — plus a client dashboard and a team admin panel.**

Next.js 16 · React 19 · TypeScript · Three.js · Tailwind CSS v4 · PostgreSQL + pgvector · Claude / Gemini / GPT · FastAPI · Docker on a Google Cloud VM

<img src="docs/screenshots/01-hero.jpg" width="720" alt="Oculon Studio home page" />

</div>

---

## Contents

1. [What this is](#what-this-is)
2. [Tour of the website](#tour-of-the-website)
3. [Client dashboard](#client-dashboard)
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

Oculon Studio builds **websites and AI assistants for small businesses in Calgary** (plumbers, clinics, salons, restaurants, trades). This repo has three parts:

| | What it is | Who uses it |
|---|---|---|
| **Marketing website** | Services in two categories — **Web Engineering (3D, Motion & Parallax)** and **Custom AI Agents & Automation** (website chatbot, AI phone & SMS receptionist, Google review agent, social media agent, marketing & follow-up agent) — launch-stage CAD pricing, blog, contact, and a live AI assistant that answers questions and books a free call. | Calgary first, plus clients across Canada and beyond |
| **Client dashboard** (`/dashboard`) | One place for the owner to see what their website and assistants did: inbox of calls/texts/chats/forms/reviews, leads & bookings, review replies, assistant on/off, website progress, business info, requests, billing. | Each client business |
| **Admin panel** (`/admin`) | The Oculon team's workspace: client requests, meetings, build progress, AI agent builder + logs, sales leads, marketing, clients, billing & revenue, settings. | The Oculon team (2 admins) |

Everything runs on **one Google Cloud VM** (Docker Compose, United States region) with encrypted nightly backups to Backblaze B2 in Toronto.

> **Demo mode:** with no database or client auth configured, `/dashboard` shows an example business (“Bow River Plumbing & Heating”) and `/admin` shows sample clients. The admin panel **always** requires its password login. All names and numbers in screenshots are fictional.

---

## Tour of the website

### 1. 3D scroll-story hero

<img src="docs/screenshots/01-hero.jpg" alt="Home page hero with headline and 3D logo" />

The first screen: “Websites & AI assistants for Calgary small businesses”, two calls to action (**Get a Free Quote**, **Try Our AI Assistant**) and the Oculon logo as a **real-time 3D object** (Three.js), built from the same rings, orbits and iris as the 2D mark. As you scroll, the hero stays pinned and plays three chapters, with giant outlined words (BUILD · ANSWER · GROW) sliding past at a different depth:

| 01 Build | 02 Answer | Finale |
|---|---|---|
| <img src="docs/screenshots/02-hero-build.jpg" alt="Build chapter" /> | <img src="docs/screenshots/03-hero-answer.jpg" alt="Answer chapter" /> | <img src="docs/screenshots/04-hero-finale.jpg" alt="Finale" /> |
| A website that brings in customers. | Never miss a call, text or chat — shows a missed call being texted back and booked. | “Let’s grow your business.” — book a free call. |

### 2. Home page sections

<img src="docs/screenshots/05-home-services.jpg" alt="Services section" />

Industries strip → the problems small businesses have and how we fix them → services → live AI demo prompts → industries we serve → our 4-step process → a preview of the client dashboard → packages → why choose us → FAQ → call to action.

### 3. Light & dark mode, mobile

| Light mode | Mobile (site + client dashboard) |
|---|---|
| <img src="docs/screenshots/06-light-mode.jpg" alt="Light mode" /> | <img src="docs/screenshots/07-mobile.jpg" alt="Mobile layouts" /> |

### 4. Marketing pages

| Services | Service detail |
|---|---|
| <img src="docs/screenshots/10-services.jpg" alt="Services page" /> | <img src="docs/screenshots/11-service-detail.jpg" alt="AI receptionist page" /> |
| Five services, each with a starting price. | Benefits, features, how it works, who it's for, FAQ (with FAQ structured data), and price. |

| Pricing | Blog post |
|---|---|
| <img src="docs/screenshots/12-pricing.jpg" alt="Pricing page" /> | <img src="docs/screenshots/13-blog-post.jpg" alt="Blog post" /> |
| Two tabs: **Web Engineering** (Portfolio & Academic Launchpad $750–$1,500 · Starter Business Website $1,500–$3,000 · Interactive 3D & Motion Experience $2,500–$4,500, plus 3D upgrade from +$750 and a $50–$100/mo care plan) and **AI Agents** (5 agents, setup from $450–$900 + $60–$120/mo). Founding Client Launch Offer banner (15% off a website + chatbot or review agent bundle). Prices are in **CAD by default**; a CAD / USD switch at the end of the Pricing and Services pages shows rounded USD prices for clients outside Canada (edit them in `src/components/site/Currency.tsx`). Edit CAD prices in `src/data/marketing.ts`. | Practical posts for owners (missed calls, Google reviews, website checklist), written as MDX. |

| About | Contact |
|---|---|
| <img src="docs/screenshots/14-about.jpg" alt="About page" /> | <img src="docs/screenshots/15-contact.jpg" alt="Contact page" /> |
| Local, plain-language, why us. | Quote form (saves a lead + emails you), phone, free 15-minute call. |

**Booking calendar (`/book`):** visitors pick a day on a month calendar — each day shows **Available**, **Some times booked** (with how many left), **Fully booked** or **Closed** — then a time (15-minute calls, Mon–Fri, Calgary time) and their details. The time is held as a request until the team RSVPs in the admin panel. Visitors only see which times are taken, never who booked them.

**Site-wide:** AI assistant bubble (answers questions, quotes packages, captures leads), free-quote pop-up, newsletter, cookie consent (analytics only after “Accept all”), LocalBusiness structured data for Calgary, sitemap, robots.txt, Open Graph image, branded 404/500.

**Removed in the small-business refocus:** case studies and testimonials (they were placeholders — add real ones when you have them), docs/help center, integrations page, careers, changelog, self-serve signup & onboarding, AI-credit pricing.

---

### 5. English & French

Every page — website, client dashboard and admin panel — is available in **English** and **French (Canadian)**. A language button (🌐 EN / FR) sits next to the light/dark toggle. The page address stays the same; the choice is remembered in a cookie (`axion_lang`).

| French website | French client dashboard |
|---|---|
| <img src="docs/screenshots/40-french.jpg" alt="French services page" /> | <img src="docs/screenshots/41-french-dashboard.jpg" alt="French client dashboard" /> |

- The website chat assistant replies in the visitor's language.
- The Privacy Policy, Terms and Cookie Policy are translated, with a note that **the English version is the official one**.
- Dates, times and counts ("3 h ago", "Dec 8 · 2:00 pm") are converted automatically.
- Names, emails, phone numbers and what customers type are never translated.

**How it works:** the English text in the code is the source. `src/components/i18n/Translator.tsx` swaps it for the matching entry in `src/i18n/fr.json` after the page loads (the page stays hidden for that moment, so visitors never see English flash). **When you add or change English text, add the same text with its French translation to that file** — anything missing simply shows in English. Wrap anything that must never be translated in `translate="no"`. Search engines see the English version.

## Client dashboard

Clients sign in at `/login` three ways: **Google**, an **email link**, or **username (or email) + password**. Accounts are created by the Oculon team — there is no public signup.

Create a client login with a password:

```bash
DATABASE_URL=... CLIENT_EMAIL=owner@business.ca CLIENT_USERNAME=bowriver \
CLIENT_PASSWORD='…' CLIENT_BUSINESS="Bow River Plumbing & Heating" \
pnpm --filter @axion/db seed:client
```

Passwords are stored as scrypt hashes; a password sign-in sets an HMAC-signed, httpOnly cookie (14 days), rate-limited to 10 tries / 15 min per IP. Without a database, one review account can be set with `CLIENT_REVIEW_*` in `.env.local`.

| Overview | Inbox |
|---|---|
| <img src="docs/screenshots/21-dashboard.jpg" alt="Client overview" /> | <img src="docs/screenshots/22-inbox.jpg" alt="Inbox" /> |
| Calls answered, chats & texts, leads, bookings; conversations per day; what needs attention; upcoming bookings; review rating; website progress. | Every call, text, chat, form and review in one list, with the AI transcript, the result (e.g. “Booked Tue 8 am”) and a reply box. |

| AI assistants | Website progress |
|---|---|
| <img src="docs/screenshots/23-assistants.jpg" alt="Assistants" /> | <img src="docs/screenshots/24-website-progress.jpg" alt="Website progress" /> |
| Turn each assistant on/off and edit its greeting. Building/training is done by the Oculon team. | Stages from discovery to launch, updates from the team, preview link, approve or request changes. |

| Reviews | Business info |
|---|---|
| <img src="docs/screenshots/25-reviews.jpg" alt="Reviews" /> | <img src="docs/screenshots/26-business-info.jpg" alt="Business info" /> |
| Rating, new reviews, suggested replies to edit and post. | Hours, service area, services & prices, FAQs and files — what the assistants answer from. |

Also: **Leads & bookings**, **Requests & help** (send a change request, see status), **Billing** (plan, add-ons, invoices, update card via Stripe portal), **Settings** (profile, business, alert preferences, team, connected accounts).

**Removed from the client side** (too technical for a small-business owner, or now done by the Oculon team): AI chat playground, agent builder, website code editor, templates, marketing hub, analytics page, integrations, API keys, files page, credits.

---

## Admin panel

Sign in at **`/admin/login`** with email + password. There are two admins:

Both admins sign in the same way and have the same access to everything, with a "Welcome back, <name>" greeting.

| Access | Ni Admin (Nigel) | Om Admin (Omid) |
|---|:---:|:---:|
| Overview | ✅ | ✅ |
| Client requests | ✅ | ✅ |
| Meetings & bookings (calendar, RSVP, block days) | ✅ | ✅ |
| Builds & progress | ✅ | ✅ |
| AI agents (builder, tests, logs) | ✅ | ✅ |
| Sales leads | ✅ | ✅ |
| Marketing | ✅ | ✅ |
| Clients (with revenue) and the client logins list | ✅ | ✅ |
| Billing & revenue | ✅ | ✅ |
| Settings | ✅ | ✅ |
| Own profile: change name and password | ✅ | ✅ |

| Om Admin overview | Agent builder |
|---|---|
| <img src="docs/screenshots/32-admin-agents.jpg" alt="Om Admin overview" /> | <img src="docs/screenshots/33-agent-builder.jpg" alt="Agent builder" /> |

| Ni Admin overview | Builds board |
|---|---|
| <img src="docs/screenshots/31-admin-overview.jpg" alt="Ni Admin overview" /> | <img src="docs/screenshots/34-builds.jpg" alt="Builds board" /> |

| Client requests | Billing & revenue |
|---|---|
| <img src="docs/screenshots/36-requests.jpg" alt="Client requests" /> | <img src="docs/screenshots/35-admin-billing.jpg" alt="Admin billing" /> |

**Meetings & bookings (`/admin/meetings`):** a month calendar of every meeting (available / has bookings / full / blocked, with a badge for requests awaiting RSVP). Click a day to see each time slot: **Accept / Maybe / Decline** each request (the person gets an email), **Accept all** or **Decline all** for the day, **Block day** / **Reopen day**, and **Add meeting** for any open time. An upcoming-meetings list sits underneath.

**How admin auth works:** passwords are stored only as **scrypt hashes** (in `users.password_hash`, or in `ADMIN_*_PASSWORD_HASH` env vars when there's no database). A successful login sets an **HMAC-signed, httpOnly cookie** (12 h). `src/proxy.ts` checks the cookie and role on every `/admin` request, and every admin page and admin API route checks again on the server. Logins are rate-limited (8 tries / 15 min per IP).

**Create or reset admins:**

```bash
# with a database
DATABASE_URL=... \
ADMIN_MASTER_EMAIL=nigel@oculonstudio.com ADMIN_MASTER_PASSWORD='…' \
ADMIN_AGENTS_EMAIL=omid@oculonstudio.com ADMIN_AGENTS_PASSWORD='…' \
pnpm --filter @axion/db seed:admins

# without a database: hash a password and put it in apps/web/.env.local
node packages/db/scripts/hash-password.mjs '…'   # escape each $ as \$ in .env files
```

### Accounts & passwords (self-serve)

Needs migration `0005_accounts_passwords` (`pnpm db:migrate`).

| Who | Can do |
|---|---|
| **Clients** (`/dashboard/settings`) | Edit name, alert phone, business details (owners only), alert preferences; change password |
| **Both admins** (`/admin/profile`) | Edit their own name; change their own password |
| **Anyone** | `/forgot-password` emails a 1-hour, single-use reset link (needs `EMAIL_*` configured) |

Rules: new passwords need 12+ characters with a letter and a number, can't contain the email name, and can't repeat the current one. Changing a password signs that person out everywhere else (cookie `iat` vs `users.password_changed_at`, and Auth.js sessions are deleted). Admins defined only in env vars (no database) can't be edited from the panel.

---

## Every page that exists

<details>
<summary><b>Marketing site (public)</b></summary>

| Route | Page |
|---|---|
| `/` | Home: 3D scroll-story hero + sections |
| `/services` | Services overview |
| `/services/websites` · `/ai-chatbots` · `/ai-receptionist` · `/google-reviews` · `/social-media` · `/local-marketing` | Service pages |
| `/pricing` | Packages, add-ons, FAQ |
| `/about` | About us |
| `/blog` + 3 posts | MDX blog |
| `/contact` | Quote form + free call |
| `/privacy` · `/terms` · `/cookies` | Legal templates (have a lawyer review) |
| `404` / `500` | Branded error pages |
| `/sitemap.xml` · `/robots.txt` · `/opengraph-image` | SEO |

</details>

<details>
<summary><b>Client sign-in & dashboard</b></summary>

`/login` · `/forgot-password` · `/verify-email` · `/invite/[token]`

`/dashboard` · `/inbox` · `/leads` · `/reviews` · `/assistants` · `/website` · `/business-info` · `/requests` · `/billing` · `/settings`

</details>

<details>
<summary><b>Admin</b></summary>

`/admin/login` · `/admin` · `/requests` · `/meetings` · `/builds` · `/agents` · `/agents/[id]` · `/leads` · `/marketing` · `/clients` · `/billing` · `/settings` · `/profile`

</details>

<details>
<summary><b>API routes</b></summary>

| Route | Purpose |
|---|---|
| `POST /api/ai-agent` | Website AI assistant (public, rate-limited) |
| `POST /api/generate` | Admin marketing content writer (admin only) |
| `POST /api/inquiry` · `/api/newsletter` | Leads & newsletter (database + email) |
| `GET/POST /api/auth/*` | Client sign-in (Auth.js) |
| `POST /api/stripe/portal` · `/webhook` | Client card/invoices portal, verified idempotent webhooks |
| `POST /api/agents/[id]/runs` | Admin test run of an agent (hands off to the Python service) |
| `GET /api/runs/[runId]/stream` | Live agent logs (Server-Sent Events, admin only) |
| `GET /api/health` | Health check |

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
| **Vercel AI SDK v7** + `@ai-sdk/anthropic`, `google`, `openai` | `src/lib/ai/*`, `/api/ai-agent`, `/api/generate` | One interface for Claude, Gemini and GPT, with streaming |
| **React Flow** (`@xyflow/react`) | Admin agent builder | Node-and-edge canvas |
| **Recharts** | Dashboard and admin charts | |
| **MDX** (`@next/mdx`) | Blog posts, legal pages | Write content as Markdown files |
| **Auth.js v5** (NextAuth) + Drizzle adapter | `src/lib/auth/*` | Client sign-in with Google or an email link, database sessions |
| **Drizzle ORM** | `packages/db` | Type-safe schema, queries and migrations |
| **PostgreSQL 17 + pgvector** | Main database (self-hosted) | Relational data + vector search for AI memory/RAG |
| **PgBouncer** | Between the app and Postgres | Connection pooling |
| **Redis** | Queues, pub/sub for live logs, rate limits | |
| **Stripe** | Client subscriptions & invoices | CAD pricing, tax, Customer Portal |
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
| Ink | `#0B1215` | Light-mode text, "Oculon" in the wordmark |
| Obsidian | `#070709` | Dark-mode background |
| Charcoal / Hairline | `#111116` / `#22222C` | Dark surfaces and borders |
| Mist / Line | `#F5F8F8` / `#D5E1E3` | Light-mode background and borders |

**Logo:** the official Oculon mark — a camera iris inside an "eye" lens, crossed by orbit paths and framed by a ring with crosshair ticks, in cyan and light steel-blue on a transparent background, so it works on light and dark pages. The navy tile (`#131B22`) from the original artwork is only used for the iPhone home-screen icon. It is redrawn as an inline SVG component (`src/components/brand/OculonLogo.tsx`) with two levels of detail: the full artwork from 64 px up, and a simplified version (ring, eye, iris, centre) for the header and favicon, where fine lines would blur. Files: `apps/web/public/brand/oculon-mark.svg`, `oculon-mark-simple.svg` and the original artwork `oculon-logo-original.webp`. The wordmark "Oculon Studio" is set in Space Grotesk.

**Tagline:** *Vision in Motion. Intelligence at Work.*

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
- Every dashboard query is scoped to the user's workspace and role (`src/lib/auth/session.ts`); admin pages and admin APIs require a signed admin session with the right role (`src/lib/admin/*`).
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
│  │     │  ├─ (auth)/            client login, invites
│  │     │  ├─ (dashboard)/       /dashboard/*
│  │     │  ├─ (admin)/           /admin/*
│  │     │  └─ api/               route handlers
│  │     ├─ components/
│  │     │  ├─ hero/              3D scroll story (Three.js)
│  │     │  ├─ marketing/         home sections (from the original landing page)
│  │     │  ├─ site/              header, footer, shared page parts
│  │     │  ├─ dashboard/         app shell (client + admin), charts, agent builder
│  │     │  ├─ client/            client dashboard widgets (inbox, reviews…)
│  │     │  ├─ admin/             admin nav, login, requests, builds board
│  │     │  └─ brand/             Oculon logo
│  │     ├─ content/              MDX blog posts
│  │     ├─ data/                 marketing copy & showcase data
│  │     ├─ lib/                  ai, auth, admin (roles, sessions), stripe, crypto, demo data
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
git clone https://github.com/NigelNoori/OculonStudio.git
cd OculonStudio
pnpm install
pnpm dev            # → http://localhost:3000  (demo mode, no keys needed)
```

**Turn on live AI:** copy `.env.example` to `apps/web/.env.local` and add one of `ANTHROPIC_API_KEY`, `GOOGLE_GENERATIVE_AI_API_KEY` or `OPENAI_API_KEY`.

**Go fully live locally:**

```bash
pnpm infra:up       # Postgres + pgvector + Redis in Docker
pnpm db:migrate     # create tables
# set AUTH_SECRET, DATABASE_URL, AUTH_GOOGLE_*, RESEND_API_KEY, ADMIN_* (see .env.example) in apps/web/.env.local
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
| Auth | `AUTH_SECRET`, `AUTH_GOOGLE_ID/SECRET` | Client sign-in |
| Admin | `ADMIN_SESSION_SECRET`, `ADMIN_MASTER_EMAIL` / `_PASSWORD_HASH`, `ADMIN_AGENTS_EMAIL` / `_PASSWORD_HASH` | Admin login when there's no database |
| Email | `RESEND_API_KEY`, `EMAIL_FROM`, `LEADS_NOTIFY_EMAIL` | Magic links, lead emails |
| AI | `ANTHROPIC_API_KEY`, `GOOGLE_GENERATIVE_AI_API_KEY`, `OPENAI_API_KEY`, `AXION_MODEL_*` | Website assistant, agents, content writer |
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
2. Run the three setup scripts in `docs/VPS_SETUP.md` (bootstrap → setup-env → first-start).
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
| Client sign-in, invites; admin password login with 2 roles | ✅ Wired: needs `AUTH_*` + DB |
| Admin AI content writer | ✅ Live with an AI key |
| Stripe customer portal, webhooks, invoices | ✅ Wired: needs Stripe keys + price ids |
| Admin agent builder, test runs, live log streaming | UI complete · runner is a first version (`apps/agents/app/runner.py`) |
| Project editor, GitHub push, deploy | UI complete · GitHub App + deploy calls are TODO |
| Client dashboard & admin lists (inbox, reviews, builds, clients…) | Sample data from `src/lib/demo-data.ts`: swap for DB queries |

---

## Timeline

| Date | Milestone |
|---|---|
| **Nov 27, 2026** | First landing page created in Google AI Studio: Vite + React + Express, with a Three.js emblem and a Gemini-powered chat (commit `36b92b1`). |
| **Nov 29, 2026** | Planning: tech stack, page list, fonts (Space Grotesk + Inter + JetBrains Mono), own VPS in Canada with Postgres + pgvector. |
| **Nov 30, 2026** | Full rebuild on Next.js 16 + Turborepo (branch `feat/nextjs-platform`):<br/>• name fixed from "Axoin" to "Axion", logo recreated in SVG<br/>• new 3D scroll-story hero<br/>• ~30 marketing pages<br/>• auth, dashboard and admin<br/>• AI chat, agents service, Stripe, VPS infrastructure and docs |
| **Dec 2, 2026** | Refocus on **Calgary small businesses**:<br/>• real logo artwork (PNG light/dark) and 3D curves traced from it<br/>• new copy, services, packages and blog<br/>• removed case studies, docs, careers, changelog, integrations, signup, credits<br/>• new client dashboard (inbox, leads, reviews, assistants, website progress, business info, requests)<br/>• admin panel with password login for two admins (Nigel, Omid) |
| **Dec 4, 2026** | Rebrand from Axion Assist to **Oculon Studio** (oculonstudio.com):<br/>• new Oculon logo (iris, eye lens and orbits) as SVG, favicon, app icon and social image<br/>• tagline "Vision in Motion. Intelligence at Work."<br/>• 3D hero rebuilt around the new mark<br/>• all text, emails, legal pages and French/Farsi translations updated |
| **Dec 4, 2026** | Farsi removed: the site, dashboard and admin are now in English and French only (Farsi dictionary, right-to-left styles and the Vazirmatn font taken out) |

---

## Roadmap

- [ ] Replace client-dashboard and admin sample data with database queries (inbox, bookings, reviews, builds, requests)
- [ ] Phone & SMS provider (e.g. Twilio) for the AI receptionist and missed-call text back
- [ ] Professional review of the French translations (especially the legal pages)
- [ ] Meta (Facebook & Instagram) app + Graph API access for the AI social media assistant
- [ ] Google Business Profile API for review sync and posting replies
- [ ] Google Calendar booking integration
- [ ] Real prices, phone number, testimonials and case studies on the website
- [ ] 2FA for admin accounts; Sentry and PostHog wiring
- [ ] Playwright end-to-end tests for client sign-in, admin roles and agent runs

---

<div align="center">
<sub>Built in Calgary, Alberta 🇨🇦 · © 2026 Oculon Studio</sub>
</div>
