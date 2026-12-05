/**
 * Marketing content — Oculon Studio (based in Calgary) helps small businesses in Calgary, across Canada and beyond with
 * websites and AI assistants (chat, phone, text, social media, reviews, bookings).
 * Pages render from this file, so edit copy and prices here.
 *
 * NOTE: prices are starting points — set your real numbers before launch.
 */

export type ServiceSlug = "websites" | "ai-chatbots" | "ai-receptionist" | "google-reviews" | "social-media" | "ai-follow-up" | "local-marketing";

export interface Service {
  slug: ServiceSlug;
  name: string;
  short: string;
  headline: string;
  intro: string;
  icon: "globe" | "message" | "phone" | "star" | "share" | "mail" | "megaphone";
  benefits: string[];
  features: { title: string; body: string }[];
  howItWorks: { title: string; body: string }[];
  goodFor: string[];
  faqs: { q: string; a: string }[];
  /** Website: one-time price. AI agents: one-time setup price. */
  priceFrom: string;
  priceNote: string;
  /** AI agents only: monthly price after setup, e.g. "$75". */
  monthly?: string;
  /** Numbers (CAD) used to show prices in CAD or USD. */
  fromCad?: number;
  monthlyCad?: number;
  /** AI agents only: what the agent does, shown on the pricing cards. */
  capabilities?: string[];
  /** false = page exists but isn't listed on the home, services or pricing pages. */
  listed?: boolean;
}

export const SERVICES: Service[] = [
  {
    slug: "websites",
    name: "Web Engineering (3D, Motion & Parallax)",
    short: "Custom websites with smooth scrolling, parallax and interactive 3D — from academic portfolios to small business sites.",
    headline: "Websites that move, load fast and bring in customers",
    intro:
      "We design and engineer custom websites for researchers, creatives, small businesses and startups: smooth scroll and parallax, subtle motion, optional interactive 3D, quick to load, easy to read on a phone, and set up for Google.",
    icon: "globe",
    benefits: ["Live in 1–3 weeks", "Smooth scroll & parallax", "Optional interactive 3D", "You own it, no lock-in"],
    features: [
      { title: "Custom design", body: "Your brand, your photos, your services — no cookie-cutter template." },
      { title: "Local SEO setup", body: "Page titles, Google Business Profile link, map, service areas (Calgary, Airdrie, Okotoks, Cochrane…)." },
      { title: "Online booking & forms", body: "Let customers book, request a quote or call with one tap." },
      { title: "Fast & secure", body: "Secure hosting with HTTPS, daily backups and updates included." },
      { title: "Easy updates", body: "Ask for changes from your dashboard — we handle them." },
      { title: "Optional 3D & motion", body: "Want something that stands out? We can add animation and 3D product views." },
    ],
    howItWorks: [
      { title: "Free call", body: "15–30 minutes to learn about your business and goals." },
      { title: "Design", body: "You see the homepage design within a week and tell us what to change." },
      { title: "Build", body: "We build every page and connect bookings, reviews and your assistant." },
      { title: "Launch", body: "We go live, submit to Google and show you your dashboard." },
    ],
    goodFor: ["Trades & home services", "Clinics & wellness", "Restaurants & cafés", "Salons & studios", "Retail & local shops"],
    faqs: [
      { q: "How long does it take?", a: "Most small business sites go live in 2–3 weeks once we have your content." },
      { q: "Do I own the website?", a: "Yes. The site and domain are yours. If you ever leave, we hand everything over." },
      { q: "Can you redo my existing site?", a: "Yes — we can redesign it and keep your Google rankings by redirecting old pages." },
      { q: "What do I need to provide?", a: "Your logo, a few photos and a list of services. We can write the text for you." },
    ],
    priceFrom: "$750",
    priceNote: "one-time · optional care plan $50–$100/mo",
    fromCad: 750,
  },
  {
    slug: "ai-chatbots",
    name: "24/7 Website & Lead Capture Chatbot",
    short: "Trained on your business data to answer FAQs, qualify visitors, and book appointments directly into your calendar.",
    headline: "Answer every customer question — even at 11 pm",
    intro:
      "Your AI chat assistant knows your services, prices, hours and policies. It answers questions instantly, collects contact details from people who are ready to buy, and books appointments straight into your calendar.",
    icon: "message",
    benefits: ["Replies in seconds, 24/7", "Trained on your business", "Sends you every lead", "Hands off to you when needed"],
    features: [
      { title: "Knows your business", body: "We train it on your services, prices, hours, FAQs and policies." },
      { title: "Lead capture", body: "Collects name, phone and what the customer needs, then texts or emails you." },
      { title: "Bookings", body: "Checks your calendar and books appointments for you." },
      { title: "Human handoff", body: "If a customer wants a person, it notifies you right away." },
      { title: "Every conversation saved", body: "Read all chats in your dashboard inbox." },
      { title: "Your tone", body: "Friendly, professional or casual — it sounds like your business." },
    ],
    howItWorks: [
      { title: "Tell us about your business", body: "We gather your FAQs, services and booking rules." },
      { title: "We set it up", body: "We train and test the assistant with you." },
      { title: "Go live", body: "It appears on your website (and Facebook/Instagram if you want)." },
      { title: "We keep improving it", body: "We review conversations monthly and fill in missing answers." },
    ],
    goodFor: ["Clinics", "Home services", "Restaurants", "Salons & spas", "Real estate"],
    faqs: [
      { q: "Will it make things up?", a: "It only answers from the information you approve. When it doesn't know, it takes a message for you." },
      { q: "Does it work with my current website?", a: "Yes. We can add it to almost any website, including Wix, Squarespace and WordPress." },
      { q: "Can I see what it says?", a: "Yes — every conversation is in your dashboard inbox." },
    ],
    priceFrom: "$600",
    priceNote: "setup + $75/mo",
    monthly: "$75",
    fromCad: 600,
    monthlyCad: 75,
    capabilities: ["Answers FAQs from your business data", "Qualifies visitors and captures leads", "Books appointments into your calendar", "Hands off to you when needed"],
  },
  {
    slug: "ai-receptionist",
    name: "AI Phone & Text (SMS) Receptionist",
    short: "Answers missed calls and texts instantly, handles inquiries, routes urgent calls, and schedules bookings 24/7.",
    headline: "Never miss another call or text",
    intro:
      "When you're on a job, with a client or closed for the night, your AI receptionist picks up. It answers common questions, books appointments, takes messages and texts back anyone you missed — so the customer doesn't call your competitor.",
    icon: "phone",
    benefits: ["Answers calls 24/7", "Missed-call text back", "Books appointments", "Call summaries to your phone"],
    features: [
      { title: "Natural voice", body: "A clear, friendly voice that answers with your business name." },
      { title: "Missed-call text back", body: "Anyone you miss gets a text within seconds offering help or a booking link." },
      { title: "Two-way texting", body: "Customers can text your business number and get instant replies." },
      { title: "Appointment reminders", body: "Automatic text reminders cut no-shows." },
      { title: "Call summaries", body: "Get a short summary and recording of every call." },
      { title: "Transfer to you", body: "Urgent calls can be forwarded to your cell." },
    ],
    howItWorks: [
      { title: "Keep your number", body: "We forward your existing number, or give you a new local 403/587/825 number." },
      { title: "Set the rules", body: "Business hours, what to book, what's urgent." },
      { title: "Test together", body: "You call it and we fine-tune the answers." },
      { title: "Go live", body: "Every call and text shows up in your dashboard inbox." },
    ],
    goodFor: ["Plumbers, electricians & HVAC", "Clinics & dental offices", "Auto repair", "Salons", "Property managers"],
    faqs: [
      { q: "Can I keep my phone number?", a: "Yes. We forward calls from your current number, or set up a new local number." },
      { q: "What if a caller wants a real person?", a: "It can transfer the call to you or take a detailed message." },
      { q: "Are calls recorded?", a: "Only if you turn it on. Callers hear a short notice when recording is on." },
    ],
    priceFrom: "$900",
    priceNote: "setup + $120/mo",
    monthly: "$120",
    fromCad: 900,
    monthlyCad: 120,
    capabilities: ["Answers missed calls and texts instantly", "Handles common inquiries", "Routes urgent calls to your cell", "Schedules bookings 24/7"],
  },
  {
    slug: "google-reviews",
    name: "Google Review & Reputation Agent",
    short: "Automatically requests reviews from happy customers via SMS/email and drafts personalized, SEO-friendly replies to Google reviews.",
    headline: "More 5-star reviews, on autopilot",
    intro:
      "Happy customers rarely leave reviews unless you ask. We send a friendly text or email after each visit with a one-tap link to your Google review page, and draft polite replies to every review for you to approve.",
    icon: "star",
    benefits: ["Automatic review requests", "AI-drafted replies", "Catch unhappy customers privately", "More visibility on Google Maps"],
    features: [
      { title: "Review requests", body: "Sent by text or email after a visit or completed job." },
      { title: "Smart follow-up", body: "One gentle reminder if they haven't reviewed yet." },
      { title: "Private feedback", body: "Customers who had a problem can tell you directly so you can fix it." },
      { title: "Reply drafts", body: "AI writes a reply to each new review; you approve with one tap." },
      { title: "Google Business Profile", body: "We keep your hours, photos and services up to date." },
      { title: "Monthly report", body: "Rating, review count and how you compare locally." },
    ],
    howItWorks: [
      { title: "Connect Google", body: "We connect your Google Business Profile." },
      { title: "Connect customers", body: "From your booking system, POS or a simple list." },
      { title: "Requests go out", body: "Automatically after each visit." },
      { title: "Watch reviews grow", body: "Track it all in your dashboard." },
    ],
    goodFor: ["Any local business with walk-in or booked customers"],
    faqs: [
      { q: "Is this allowed by Google?", a: "Yes. We ask every customer for an honest review and never offer rewards for reviews or filter who gets asked, in line with Google's rules." },
      { q: "Do I need special software?", a: "No. We work with most booking tools, or you can upload a customer list." },
    ],
    priceFrom: "$450",
    priceNote: "setup + $60/mo",
    monthly: "$60",
    fromCad: 450,
    monthlyCad: 60,
    capabilities: ["Review requests by SMS and email", "One gentle reminder", "Personalized, SEO-friendly reply drafts", "Private feedback from unhappy customers"],
  },
  {
    slug: "social-media",
    name: "Social Media Content & Scheduling Agent",
    short: "Generates on-brand posts, captions, and visual concepts tailored to your niche and schedules them across platforms.",
    headline: "On-brand posts, written and scheduled for you",
    intro:
      "Your social media agent learns your brand and niche, then generates posts, captions and visual concepts each week. You approve them with one tap and it schedules them across Facebook, Instagram and more. It can also answer DMs and comments using your prices, hours and policies.",
    icon: "share",
    benefits: ["On-brand posts & captions", "Visual concepts", "Scheduled across platforms", "Optional DM & comment replies"],
    features: [
      { title: "DM replies 24/7", body: "Answers Facebook Messenger and Instagram DMs in seconds, in your tone." },
      { title: "Comment replies", body: "Replies to common questions in comments and moves sales chats to DMs." },
      { title: "Lead capture & booking", body: "Collects name, phone and what they need, or books them straight into your calendar." },
      { title: "Post drafts", body: "Writes posts from your photos, offers and seasonal ideas; nothing goes live until you approve it." },
      { title: "Scheduling", body: "Approved posts go out at the best times for your audience." },
      { title: "Hands off to you", body: "Complaints, refunds and anything sensitive are flagged to you, never answered by AI." },
    ],
    howItWorks: [
      { title: "Connect your pages", body: "You give us access to your Facebook Page and Instagram business account." },
      { title: "Teach it your business", body: "We load your services, prices, FAQs and the kind of posts you like." },
      { title: "Test together", body: "You message it and we fine-tune replies before it goes live." },
      { title: "Go live", body: "Messages and comments appear in your dashboard inbox; post drafts wait for your approval." },
    ],
    goodFor: ["Salons, barbers & studios", "Restaurants & cafés", "Clinics & wellness", "Retail shops", "Trades with busy Facebook pages"],
    faqs: [
      { q: "Will it post without asking me?", a: "Not unless you want it to. By default every post waits for your approval in the dashboard." },
      { q: "Which platforms does it work on?", a: "Facebook and Instagram to start. Google Business messages and TikTok comments can be added on request." },
      { q: "What if someone is upset?", a: "Complaints and sensitive messages are flagged to you right away instead of getting an AI reply." },
    ],
    priceFrom: "$500",
    priceNote: "setup + $80/mo",
    monthly: "$80",
    fromCad: 500,
    monthlyCad: 80,
    capabilities: ["Posts and captions in your brand voice", "Visual concepts for each post", "Scheduling across platforms", "You approve before anything goes live"],
  },
  {
    slug: "ai-follow-up",
    name: "AI Marketing & Follow-Up Agent",
    short: "Automates email/SMS lead nurturing campaigns, re-engages past leads, and tracks campaign conversions.",
    headline: "Every lead followed up — automatically",
    intro:
      "Most leads don't buy on the first contact. Your follow-up agent sends timely, personal emails and texts to new leads, wakes up past customers and old inquiries with the right offer, and shows you which campaigns actually turn into bookings.",
    icon: "mail",
    benefits: ["Email & SMS nurturing", "Re-engages past leads", "Conversion tracking", "Stops when they book"],
    features: [
      { title: "Lead nurturing sequences", body: "A short series of friendly emails and texts after every new inquiry, written in your voice." },
      { title: "Re-engagement campaigns", body: "Reaches out to past leads and customers with seasonal offers and reminders." },
      { title: "Smart timing", body: "Sends at sensible hours and pauses as soon as someone replies or books." },
      { title: "Conversion tracking", body: "See opens, replies and bookings for every campaign in your dashboard." },
      { title: "Consent built in", body: "Only messages people who opted in, with easy unsubscribe (CASL-friendly)." },
      { title: "You approve the messages", body: "We draft every sequence with you before it goes live." },
    ],
    howItWorks: [
      { title: "Connect your leads", body: "From your website forms, chatbot, booking tool or a simple list." },
      { title: "Plan the messages", body: "We write the sequences and offers with you." },
      { title: "Go live", body: "New and past leads start getting timely follow-ups." },
      { title: "Track and improve", body: "Monthly results and tweaks to what's working." },
    ],
    goodFor: ["Clinics & wellness", "Home services", "Salons & studios", "Real estate", "Startups & online services"],
    faqs: [
      { q: "Will it spam my customers?", a: "No. It only contacts people who opted in, sends a few well-timed messages and stops when they reply or book." },
      { q: "Which tools does it work with?", a: "Most email and SMS providers, CRMs and booking tools. We can also start from a spreadsheet." },
      { q: "Can I see the results?", a: "Yes — opens, replies and bookings for each campaign are in your dashboard." },
    ],
    priceFrom: "$750",
    priceNote: "setup + $100/mo",
    monthly: "$100",
    fromCad: 750,
    monthlyCad: 100,
    capabilities: ["Email & SMS lead nurturing", "Re-engages past leads", "Pauses when someone replies or books", "Tracks campaign conversions"],
  },
  {
    slug: "local-marketing",
    listed: false,
    name: "Local SEO & Marketing",
    short: "Show up when Calgarians search for what you do, and stay in touch with past customers.",
    headline: "Get found by customers in Calgary",
    intro:
      "We help you rank in local Google searches and Google Maps, and run simple, effective marketing: monthly social posts, email newsletters and seasonal promotions — written with AI, checked by people.",
    icon: "megaphone",
    benefits: ["Rank on Google Maps", "Monthly social posts", "Email & text promotions", "Clear monthly report"],
    features: [
      { title: "Local SEO", body: "Google Business Profile, local listings and on-page SEO for your service areas." },
      { title: "Social media posts", body: "8–12 posts a month for Facebook and Instagram." },
      { title: "Email newsletters", body: "Monthly email to past customers with offers and news." },
      { title: "Promotions", body: "Seasonal campaigns (e.g. Stampede, back-to-school, holidays)." },
      { title: "Ads (optional)", body: "Google and Meta ads managed for you." },
      { title: "Reporting", body: "Calls, bookings and website visits each month — in plain English." },
    ],
    howItWorks: [
      { title: "Audit", body: "We check your Google presence and competitors." },
      { title: "Plan", body: "A simple 90-day plan." },
      { title: "Do the work", body: "We create and publish everything." },
      { title: "Report", body: "Monthly results and next steps." },
    ],
    goodFor: ["Businesses ready to grow beyond word of mouth"],
    faqs: [
      { q: "Is there a contract?", a: "No long contracts — month to month after the first 3 months." },
      { q: "Do I approve posts?", a: "Yes. You can approve everything in your dashboard, or let us post automatically." },
    ],
    priceFrom: "$399",
    priceNote: "per month",
  },
];

export const getService = (slug: string) => SERVICES.find((s) => s.slug === slug);
/** Services shown on the home, services and pricing pages. */
export const LISTED_SERVICES = SERVICES.filter((s) => s.listed !== false);
/** The AI agent services, in the order they're shown. */
export const AI_AGENTS = LISTED_SERVICES.filter((s) => s.slug !== "websites");

/* ------------------------------------------------------------------ */
/* Packages (pricing page)                                             */
/* ------------------------------------------------------------------ */

export interface WebTier {
  id: "launchpad" | "business" | "interactive";
  name: string;
  price: string;
  /** CAD range, used to show the price in CAD or USD. */
  min: number;
  max: number;
  bestFor: string;
  includes: string[];
  featured?: boolean;
}

/** Web Engineering (3D, Motion & Parallax) — launch-stage starter pricing, CAD. */
export const WEB_TIERS: WebTier[] = [
  {
    id: "launchpad",
    name: "Portfolio & Academic Launchpad",
    price: "$750 – $1,500",
    min: 750,
    max: 1500,
    bestFor: "Researchers, academic labs, creatives, and consultants.",
    includes: ["1–3 custom pages", "Sleek UI/UX", "Smooth scroll & parallax transitions", "Mobile optimization", "Fast 1–2 week turnaround"],
  },
  {
    id: "business",
    name: "Starter Business Website",
    price: "$1,500 – $3,000",
    min: 1500,
    max: 3000,
    bestFor: "Small businesses, clinics, local services, and early-stage startups.",
    featured: true,
    includes: ["4–6 custom pages", "Tailored brand design", "Subtle motion effects", "Technical SEO setup", "Contact/booking integration", "CMS for easy content editing"],
  },
  {
    id: "interactive",
    name: "Interactive 3D & Motion Experience",
    price: "$2,500 – $4,500",
    min: 2500,
    max: 4500,
    bestFor: "Research labs, product brands, real estate, and tech startups.",
    includes: [
      "Everything in Starter Business Website",
      "1–2 interactive 3D elements (Three.js/Spline product viewer, interactive data model, or animated 3D hero section)",
      "Custom scroll-driven storytelling",
    ],
  },
];
/** Kept for forms that list packages. */
export const PACKAGES = WEB_TIERS;

export const WEB_EXTRAS = [
  { name: "Interactive 3D / Motion Upgrade", min: 750, max: undefined as number | undefined, unit: "starting at", body: "Add a custom 3D hero or product viewer to any site." },
  { name: "Monthly Care & Hosting Plan", min: 50, max: 100 as number | undefined, unit: "/month", body: "Managed hosting, SSL, backups, and up to 1 hour of monthly updates." },
];

export const LAUNCH_OFFER = {
  text: "Launching a new brand? Bundle a Custom Website + AI Chatbot or Review Agent and save 15% with our Founding Client Launch Offer.",
  note: "Prices in CAD by default — USD available below. Founding client rates available for a limited number of projects.",
};

export const PRICING_FAQS = [
  { q: "Are there contracts?", a: "No long contracts. AI agent plans are month-to-month after the first 3 months." },
  { q: "Are prices in Canadian dollars?", a: "Yes, CAD is our default (plus GST for Canadian clients). Outside Canada? Switch to US dollars at the bottom of the page." },
  { q: "Do you work with clients outside Calgary?", a: "Yes. Calgary is home and our first focus, but we work remotely with clients across Canada and beyond — by video call, email and your client dashboard." },
  { q: "Why are prices shown as a range?", a: "Website prices depend on the number of pages and how much custom design, motion and 3D you need. After a free discovery call you get a fixed quote — no surprises." },
  { q: "Can I start small and add later?", a: "Yes. Start with a website or a single AI agent and add more later." },
  { q: "What if I already have a website?", a: "Any AI agent can be added to your current site, or we can redesign it." },
  { q: "Where is my data stored?", a: "On secure Google Cloud servers in the United States, with encrypted connections and encrypted daily backups. We never sell your data. AI requests are processed by trusted AI providers under agreements that don't let them train on your data." },
];

/* ------------------------------------------------------------------ */

export const INDUSTRIES = [
  { name: "Trades & home services", examples: "Plumbing, HVAC, electrical, landscaping, cleaning", icon: "wrench" },
  { name: "Clinics & wellness", examples: "Dental, physio, chiropractic, massage", icon: "heart" },
  { name: "Restaurants & cafés", examples: "Menus, reservations, catering", icon: "utensils" },
  { name: "Salons & studios", examples: "Hair, nails, barbers, fitness", icon: "scissors" },
  { name: "Auto services", examples: "Repair shops, detailing, tires", icon: "car" },
  { name: "Retail & local shops", examples: "Boutiques, specialty stores", icon: "store" },
] as const;

export const WHY_US = [
  { title: "Calgary-based, remote-friendly", body: "We meet in person in Calgary or on video anywhere, know the local market, and answer the phone." },
  { title: "Built for small business", body: "Clear prices, no long contracts, and tools that save you time every week." },
  { title: "You stay in control", body: "See every call, chat, lead and review in one simple dashboard." },
  { title: "Your data is protected", body: "Encrypted, backed up daily and never sold or used for marketing." },
];

export const PROCESS = [
  { title: "Free 15-minute call", body: "Tell us about your business and what's eating up your time." },
  { title: "Clear proposal", body: "A fixed price and timeline — no surprises." },
  { title: "We build & set up", body: "Website and AI agents ready in 1–3 weeks." },
  { title: "Launch & support", body: "We train you on your dashboard and keep improving things monthly." },
];
