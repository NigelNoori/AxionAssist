/**
 * Marketing content — Axion Assist helps Calgary small businesses with
 * websites and AI assistants (chat, phone, text, social media, reviews, bookings).
 * Pages render from this file, so edit copy and prices here.
 *
 * NOTE: prices are starting points — set your real numbers before launch.
 */

export type ServiceSlug = "websites" | "ai-chatbots" | "ai-receptionist" | "google-reviews" | "social-media" | "local-marketing";

export interface Service {
  slug: ServiceSlug;
  name: string;
  short: string;
  headline: string;
  intro: string;
  icon: "globe" | "message" | "phone" | "star" | "share" | "megaphone";
  benefits: string[];
  features: { title: string; body: string }[];
  howItWorks: { title: string; body: string }[];
  goodFor: string[];
  faqs: { q: string; a: string }[];
  priceFrom: string;
  priceNote: string;
}

export const SERVICES: Service[] = [
  {
    slug: "websites",
    name: "Websites",
    short: "Fast, mobile-friendly websites that get you found on Google and turn visitors into calls and bookings.",
    headline: "A website that brings in customers, not just looks nice",
    intro:
      "We design and build modern websites for Calgary small businesses: quick to load, easy to read on a phone, set up for local Google searches, and connected to your bookings, reviews and AI assistant.",
    icon: "globe",
    benefits: ["Live in 2–3 weeks", "Built for phones first", "Set up for local Google search", "You own it, no lock-in"],
    features: [
      { title: "Custom design", body: "Your brand, your photos, your services — no cookie-cutter template." },
      { title: "Local SEO setup", body: "Page titles, Google Business Profile link, map, service areas (Calgary, Airdrie, Okotoks, Cochrane…)." },
      { title: "Online booking & forms", body: "Let customers book, request a quote or call with one tap." },
      { title: "Fast & secure", body: "Hosted in Canada with HTTPS, backups and updates included." },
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
    priceFrom: "$1,800",
    priceNote: "one-time, plus $49/mo hosting & care",
  },
  {
    slug: "ai-chatbots",
    name: "AI Chat Assistant",
    short: "A friendly chat assistant on your website that answers questions 24/7, captures leads and books appointments.",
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
    priceFrom: "$149",
    priceNote: "per month, setup included",
  },
  {
    slug: "ai-receptionist",
    name: "AI Phone & Text Receptionist",
    short: "Never miss a call again. An AI receptionist answers calls and texts, books appointments and texts back missed callers.",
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
    priceFrom: "$249",
    priceNote: "per month, includes 300 minutes",
  },
  {
    slug: "google-reviews",
    name: "Google Reviews & Reputation",
    short: "Get more 5-star Google reviews automatically and reply to every review in minutes.",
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
    priceFrom: "$99",
    priceNote: "per month",
  },
  {
    slug: "social-media",
    name: "AI Social Media Assistant",
    short: "Replies to Facebook & Instagram messages and comments 24/7, and drafts posts for you to approve.",
    headline: "Never leave a DM or comment unanswered",
    intro:
      "Customers message you on Facebook and Instagram at all hours. Your AI social media assistant replies within seconds using your prices, hours and policies, turns questions into bookings and leads, and drafts on-brand posts each week that you approve with one tap.",
    icon: "share",
    benefits: ["Instant replies to DMs", "Answers comments", "Weekly post drafts", "Leads sent to your inbox"],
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
    priceFrom: "$199",
    priceNote: "per month, setup included",
  },
  {
    slug: "local-marketing",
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

/* ------------------------------------------------------------------ */
/* Packages (pricing page)                                             */
/* ------------------------------------------------------------------ */

export interface Package {
  id: "starter" | "growth" | "pro";
  name: string;
  tagline: string;
  setup: string;
  monthly: string;
  features: string[];
  featured?: boolean;
}

export const PACKAGES: Package[] = [
  {
    id: "starter",
    name: "Starter",
    tagline: "A professional website to get you online.",
    setup: "$1,800",
    monthly: "$49",
    features: [
      "Up to 5-page custom website",
      "Mobile-friendly & fast",
      "Local SEO setup + Google Business Profile",
      "Contact & quote forms",
      "Hosting in Canada, backups, updates",
      "Client dashboard",
    ],
  },
  {
    id: "growth",
    name: "Growth",
    tagline: "Website + AI assistant + reviews. Most popular.",
    setup: "$2,900",
    monthly: "$249",
    featured: true,
    features: [
      "Everything in Starter (up to 8 pages)",
      "AI chat assistant on your website",
      "Online booking",
      "Automatic Google review requests",
      "Unified inbox for chats, forms & reviews",
      "Monthly improvement check-in",
    ],
  },
  {
    id: "pro",
    name: "Pro",
    tagline: "Never miss a customer — calls, texts and chat.",
    setup: "$3,900",
    monthly: "$449",
    features: [
      "Everything in Growth",
      "AI phone receptionist (300 min/mo)",
      "Missed-call text back & two-way texting",
      "Appointment reminders by text",
      "Monthly social posts (8)",
      "Priority support",
    ],
  },
];

export const ADD_ONS = [
  { name: "AI chat assistant (on any website)", price: "$149/mo" },
  { name: "AI phone & text receptionist", price: "$249/mo" },
  { name: "Google review automation", price: "$99/mo" },
  { name: "AI social media assistant (DMs, comments, post drafts)", price: "$199/mo" },
  { name: "Local SEO & social posts", price: "from $399/mo" },
  { name: "Extra pages / online store", price: "quoted" },
];

export const PRICING_FAQS = [
  { q: "Are there contracts?", a: "No long contracts. Monthly plans are month-to-month after the first 3 months." },
  { q: "Are prices in Canadian dollars?", a: "Yes, all prices are in CAD. GST is added at checkout." },
  { q: "Can I start small and add later?", a: "Yes. Most clients start with a website and add an assistant or review automation later." },
  { q: "What if I already have a website?", a: "Add any assistant to your current site, or we can redesign it." },
  { q: "Where is my data stored?", a: "On servers in Canada. AI requests are processed by trusted AI providers under agreements that don't let them train on your data." },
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
  { title: "Local to Calgary", body: "We meet in person or on video, know the local market, and answer the phone." },
  { title: "Built for small business", body: "Clear prices, no long contracts, and tools that save you time every week." },
  { title: "You stay in control", body: "See every call, chat, lead and review in one simple dashboard." },
  { title: "Your data stays in Canada", body: "Hosted on Canadian servers, with privacy built in." },
];

export const PROCESS = [
  { title: "Free 20-minute call", body: "Tell us about your business and what's eating up your time." },
  { title: "Clear proposal", body: "A fixed price and timeline — no surprises." },
  { title: "We build & set up", body: "Website and assistants ready in 2–3 weeks." },
  { title: "Launch & support", body: "We train you on your dashboard and keep improving things monthly." },
];
