/**
 * Sample data for demo mode (no database yet).
 * Client side: one example Calgary business. Admin side: several clients.
 * All names, numbers and messages here are fictional.
 */

/* ================================================================== */
/* Client (business owner) view                                        */
/* ================================================================== */

export const DEMO_USER = {
  id: "00000000-0000-4000-8000-000000000001",
  name: "Sarah Chen",
  email: "sarah@bowriverplumbing.ca",
  image: null,
};

export const DEMO_WORKSPACE = {
  id: "00000000-0000-4000-8000-0000000000aa",
  name: "Bow River Plumbing & Heating",
  slug: "bow-river-plumbing",
  plan: "growth",
  creditBalance: 0,
};

export const CLIENT_STATS = [
  { label: "Calls answered", value: "214", delta: "+31 vs last month", up: true },
  { label: "Chats & texts", value: "386", delta: "+18%", up: true },
  { label: "New leads", value: "38", delta: "+9", up: true },
  { label: "Bookings", value: "61", delta: "+12", up: true },
];

export const ACTIVITY_SERIES = Array.from({ length: 30 }, (_, i) => {
  const d = new Date(Date.UTC(2026, 10, 1 + i));
  const weekend = [0, 6].includes(d.getUTCDay());
  return {
    date: d.toISOString().slice(5, 10),
    conversations: Math.round((weekend ? 8 : 15) + 6 * Math.sin(i / 3) + i * 0.3),
    leads: Math.max(0, Math.round((weekend ? 0.6 : 1.4) + Math.cos(i / 4) + i * 0.02)),
  };
});

export type Channel = "call" | "chat" | "sms" | "social" | "form" | "review";
export interface InboxItem {
  id: string;
  channel: Channel;
  from: string;
  contact: string;
  preview: string;
  time: string;
  status: "new" | "handled" | "needs reply";
  outcome?: string;
  transcript: { who: "customer" | "assistant" | "you"; text: string }[];
}

export const INBOX: InboxItem[] = [
  {
    id: "m1",
    channel: "call",
    from: "Mike Daniels",
    contact: "(403) 555-0142",
    preview: "Furnace stopped working, needs someone tomorrow morning.",
    time: "9:47 pm",
    status: "handled",
    outcome: "Booked: Tue 8:00 am · Furnace repair",
    transcript: [
      { who: "assistant", text: "Thanks for calling Bow River Plumbing & Heating, this is the virtual assistant. How can I help?" },
      { who: "customer", text: "Hi, my furnace stopped working tonight. Can someone come tomorrow?" },
      { who: "assistant", text: "I'm sorry to hear that. I have 8:00 am or 1:00 pm tomorrow in Tuscany. Which works better?" },
      { who: "customer", text: "8 am please." },
      { who: "assistant", text: "You're booked for Tuesday at 8:00 am. You'll get a text confirmation, and the technician will call when on the way." },
    ],
  },
  {
    id: "m2",
    channel: "sms",
    from: "(587) 555-0199",
    contact: "(587) 555-0199",
    preview: "Do you do hot water tank replacements? How much roughly?",
    time: "8:12 pm",
    status: "needs reply",
    transcript: [
      { who: "assistant", text: "Hi, this is Bow River Plumbing & Heating — sorry we missed your call! How can we help? Reply STOP to opt out." },
      { who: "customer", text: "Do you do hot water tank replacements? How much roughly?" },
      { who: "assistant", text: "Yes! Most 40–50 gal tank replacements are $1,800–$2,600 installed, depending on the model. Would you like a free quote visit?" },
      { who: "customer", text: "Can someone call me to talk about tankless?" },
    ],
  },
  {
    id: "m3",
    channel: "chat",
    from: "Website visitor",
    contact: "jen.k@example.com",
    preview: "Asked about service area (Airdrie) and left email for a quote.",
    time: "4:30 pm",
    status: "new",
    outcome: "Lead captured · Kitchen sink & dishwasher install",
    transcript: [
      { who: "customer", text: "Do you service Airdrie?" },
      { who: "assistant", text: "Yes, we serve Airdrie, Cochrane, Okotoks and all of Calgary. What can we help with?" },
      { who: "customer", text: "New kitchen sink and dishwasher install. Can I get a quote?" },
      { who: "assistant", text: "Absolutely. What's the best email or phone for our team to send the quote?" },
      { who: "customer", text: "jen.k@example.com" },
    ],
  },
  {
    id: "m6",
    channel: "social",
    from: "@calgary.reno.dan",
    contact: "Instagram DM",
    preview: "Saw your post about tankless heaters — do you install in Airdrie?",
    time: "2:15 pm",
    status: "handled",
    outcome: "Lead captured · Tankless water heater quote",
    transcript: [
      { who: "customer", text: "Saw your post about tankless heaters, do you install in Airdrie?" },
      { who: "assistant", text: "Yes, we install in Airdrie! Most tankless installs are $3,500–$5,200 depending on the unit and venting. Want a free quote visit?" },
      { who: "customer", text: "Sure, I'm free Thursday afternoon. 403-555-0163" },
      { who: "assistant", text: "Thanks Dan! I've passed this to our team and someone will call you today to confirm Thursday." },
    ],
  },
  {
    id: "m4",
    channel: "review",
    from: "Priya S.",
    contact: "Google",
    preview: "★★★★★ “Fast, friendly and tidy. Fixed our leak the same day.”",
    time: "Yesterday",
    status: "needs reply",
    transcript: [{ who: "customer", text: "Fast, friendly and tidy. Fixed our leak the same day. Highly recommend!" }],
  },
  {
    id: "m5",
    channel: "form",
    from: "Tom Becker",
    contact: "(403) 555-0177",
    preview: "Quote request: basement bathroom rough-in.",
    time: "Yesterday",
    status: "new",
    transcript: [{ who: "customer", text: "Looking for a quote to rough in a basement bathroom in Evanston. Flexible on timing." }],
  },
];

export const LEADS = [
  { id: "l1", name: "Jen K.", contact: "jen.k@example.com", need: "Kitchen sink & dishwasher install", source: "Website chat", status: "new", date: "Today" },
  { id: "l2", name: "(587) 555-0199", contact: "(587) 555-0199", need: "Tankless water heater", source: "Text", status: "contacted", date: "Today" },
  { id: "l3", name: "Tom Becker", contact: "(403) 555-0177", need: "Basement bathroom rough-in", source: "Website form", status: "new", date: "Yesterday" },
  { id: "l4", name: "Alicia M.", contact: "(403) 555-0108", need: "Water softener", source: "Phone", status: "quoted", date: "Nov 28" },
  { id: "l5", name: "Greg P.", contact: "greg@example.com", need: "Drain cleaning", source: "Website chat", status: "won", date: "Nov 27" },
];

export const BOOKINGS = [
  { id: "b1", customer: "Mike Daniels", service: "Furnace repair", when: "Tue, Dec 2 · 8:00 am", area: "Tuscany", source: "Phone (AI)", status: "confirmed" },
  { id: "b2", customer: "Lena Ortiz", service: "Annual furnace tune-up", when: "Tue, Dec 2 · 1:00 pm", area: "Signal Hill", source: "Website", status: "confirmed" },
  { id: "b3", customer: "Raj Patel", service: "Leaky faucet", when: "Wed, Dec 3 · 10:30 am", area: "Mahogany", source: "Text (AI)", status: "reminder sent" },
  { id: "b4", customer: "Chris W.", service: "Quote visit — hot water tank", when: "Thu, Dec 4 · 9:00 am", area: "Airdrie", source: "Website chat", status: "confirmed" },
];

export const REVIEW_STATS = { rating: 4.9, total: 142, newThisMonth: 12, requestsSent: 58, responseRate: "21%" };

export const REVIEWS = [
  {
    id: "r1",
    author: "Priya S.",
    rating: 5,
    text: "Fast, friendly and tidy. Fixed our leak the same day. Highly recommend!",
    date: "Yesterday",
    replied: false,
    draft: "Thank you so much, Priya! We're glad we could fix that leak quickly for you. — Sarah & the Bow River team",
  },
  {
    id: "r2",
    author: "Daniel R.",
    rating: 5,
    text: "Booked through their text line at 10 pm and had a tech here first thing in the morning. Great service.",
    date: "Nov 28",
    replied: true,
    draft: "",
  },
  {
    id: "r3",
    author: "Megan L.",
    rating: 4,
    text: "Good work on the water heater. Arrival window was a bit wide but they called ahead.",
    date: "Nov 25",
    replied: false,
    draft: "Thanks for the feedback, Megan! Glad the new water heater is working well. We're working on tighter arrival windows — appreciate you letting us know.",
  },
];

export interface Assistant {
  id: string;
  name: string;
  type: "chat" | "phone" | "sms" | "social" | "reviews";
  enabled: boolean;
  status: string;
  handled30d: number;
  detail: string;
  greeting: string;
}

export const ASSISTANTS: Assistant[] = [
  { id: "a1", name: "Website chat assistant", type: "chat", enabled: true, status: "Live on bowriverplumbing.ca", handled30d: 247, detail: "Answers questions, captures leads, books appointments", greeting: "Hi! I'm the Bow River assistant. How can we help today?" },
  { id: "a2", name: "AI phone receptionist", type: "phone", enabled: true, status: "Answering (403) 555-0100 after hours", handled30d: 214, detail: "Answers after-hours & overflow calls, books jobs, flags emergencies", greeting: "Thanks for calling Bow River Plumbing & Heating…" },
  { id: "a3", name: "Missed-call text back", type: "sms", enabled: true, status: "On", handled30d: 139, detail: "Texts anyone you miss within seconds", greeting: "Hi, this is Bow River Plumbing & Heating — sorry we missed your call! How can we help? Reply STOP to opt out." },
  { id: "a5", name: "Social media assistant", type: "social", enabled: true, status: "Replying on Facebook & Instagram", handled30d: 96, detail: "Answers DMs and comments, captures leads, drafts weekly posts for your approval", greeting: "Hi! Thanks for reaching out to Bow River Plumbing & Heating. What can we help with?" },
  { id: "a4", name: "Google review requests", type: "reviews", enabled: true, status: "Sends 2 hours after each job", handled30d: 58, detail: "Asks every customer for an honest review, one reminder", greeting: "Thanks for choosing Bow River Plumbing & Heating! Would you leave us a quick review? Reply STOP to opt out." },
];

export const WEBSITE_PROJECT = {
  name: "bowriverplumbing.ca — redesign",
  progress: 72,
  stage: "Your review",
  previewUrl: "https://preview.oculonstudio.com/bow-river",
  liveUrl: "https://bowriverplumbing.ca",
  manager: "Oculon Studio team",
  stages: [
    { name: "Discovery call", status: "done", date: "Nov 10" },
    { name: "Design", status: "done", date: "Nov 17" },
    { name: "Build", status: "done", date: "Nov 26" },
    { name: "Your review", status: "current", date: "Due Dec 4" },
    { name: "Launch", status: "upcoming", date: "Target Dec 8" },
  ],
  updates: [
    { date: "Nov 30", text: "All pages built. Preview link ready for your review." },
    { date: "Nov 26", text: "Booking form connected to your Google Calendar." },
    { date: "Nov 19", text: "Homepage design approved." },
  ],
};

export const BUSINESS_INFO = {
  hours: [
    { day: "Mon–Fri", time: "7:00 am – 6:00 pm" },
    { day: "Saturday", time: "8:00 am – 2:00 pm" },
    { day: "Sunday", time: "Emergencies only" },
  ],
  serviceArea: "Calgary, Airdrie, Cochrane, Okotoks, Chestermere",
  services: [
    { name: "Furnace repair", price: "Service call $129 + parts" },
    { name: "Hot water tank replacement", price: "$1,800–$2,600 installed" },
    { name: "Drain cleaning", price: "From $189" },
    { name: "Leak repair", price: "From $149" },
  ],
  faqs: [
    { q: "Do you offer emergency service?", a: "Yes, 24/7 for no heat and active leaks. After-hours rate applies." },
    { q: "Do you offer financing?", a: "Yes, for installs over $1,500 (OAC)." },
    { q: "Are you licensed and insured?", a: "Yes — licensed journeyman plumbers and gasfitters, fully insured." },
  ],
};

export const REQUESTS = [
  { id: "R-1042", type: "Website change", subject: "Add financing info to the Water Heaters page", status: "in progress", updated: "2 h ago" },
  { id: "R-1038", type: "Assistant", subject: "Teach the assistant our new Sunday emergency rate", status: "done", updated: "Nov 27" },
  { id: "R-1031", type: "Question", subject: "Can we get a second phone number for Airdrie?", status: "answered", updated: "Nov 22" },
];

export const PLAN = {
  name: "Growth",
  monthly: "$249",
  includes: ["Website hosting & care", "Website chat assistant", "Online booking", "Google review automation"],
  addOns: [{ name: "AI phone & text receptionist", price: "$249/mo" }],
  nextInvoice: "Dec 15, 2026",
};

export const INVOICES = [
  { id: "INV-2026-114", date: "Nov 15, 2026", amount: "$522.90", status: "paid", note: "Growth + Phone add-on, incl. GST" },
  { id: "INV-2026-097", date: "Oct 15, 2026", amount: "$522.90", status: "paid", note: "" },
  { id: "INV-2026-071", date: "Sep 15, 2026", amount: "$3,045.00", status: "paid", note: "Website setup, incl. GST" },
];

export const NOTIFICATIONS = [
  { id: "n1", title: "Text needs a reply", body: "(587) 555-0199 asked to talk about tankless.", time: "8:12 pm", unread: true, href: "/dashboard/inbox" },
  { id: "n2", title: "New 5★ review from Priya S.", body: "A reply draft is ready.", time: "Yesterday", unread: true, href: "/dashboard/reviews" },
  { id: "n3", title: "Website preview ready", body: "Please review by Dec 4.", time: "Nov 30", unread: false, href: "/dashboard/website" },
];

/* ================================================================== */
/* Admin (Oculon Studio team) view                                      */
/* ================================================================== */

export const ADMIN_TEAM = [
  { id: "t1", name: "Ni Admin", email: "nigel@oculonstudio.com", role: "master_admin", lastActive: "Now" },
  { id: "t2", name: "Om Admin", email: "omid@oculonstudio.com", role: "agents_admin", lastActive: "1 h ago" },
];

export const CLIENTS = [
  { id: "c1", business: "Bow River Plumbing & Heating", industry: "Trades", owner: "Sarah Chen", phone: "(403) 555-0100", plan: "Growth + Phone", mrr: 498, status: "active", since: "Sep 2026" },
  { id: "c2", business: "Peak Smile Dental", industry: "Clinic", owner: "Dr. Omar Haddad", phone: "(403) 555-0111", plan: "Pro", mrr: 449, status: "active", since: "Oct 2026" },
  { id: "c3", business: "Kensington Cuts", industry: "Salon", owner: "Maya Ito", phone: "(587) 555-0122", plan: "Growth", mrr: 249, status: "onboarding", since: "Nov 2026" },
  { id: "c4", business: "Marda Loop Bistro", industry: "Restaurant", owner: "Luca Romano", phone: "(403) 555-0133", plan: "Starter", mrr: 49, status: "active", since: "Aug 2026" },
  { id: "c5", business: "Foothills Auto Care", industry: "Auto", owner: "Jake Miller", phone: "(403) 555-0144", plan: "Chat assistant", mrr: 149, status: "trial", since: "Nov 2026" },
];

export const BUILD_STAGES = ["Discovery", "Design", "Build", "Client review", "Launched"] as const;

export const BUILDS = [
  { id: "p1", client: "Bow River Plumbing & Heating", item: "Website redesign", stage: "Client review", progress: 72, due: "Dec 8", owner: "Ni Admin" },
  { id: "p2", client: "Kensington Cuts", item: "New website + booking", stage: "Design", progress: 30, due: "Dec 15", owner: "Ni Admin" },
  { id: "p3", client: "Kensington Cuts", item: "Chat assistant setup", stage: "Discovery", progress: 10, due: "Dec 15", owner: "Om Admin" },
  { id: "p4", client: "Foothills Auto Care", item: "Chat assistant (trial)", stage: "Build", progress: 60, due: "Dec 5", owner: "Om Admin" },
  { id: "p5", client: "Peak Smile Dental", item: "AI phone receptionist", stage: "Launched", progress: 100, due: "Nov 20", owner: "Om Admin" },
  { id: "p6", client: "Marda Loop Bistro", item: "Reservations page", stage: "Build", progress: 45, due: "Dec 10", owner: "Ni Admin" },
];

export const CLIENT_AGENTS = [
  { id: "bow-river-phone", client: "Bow River Plumbing & Heating", name: "Phone receptionist", type: "phone", status: "active", handled30d: 214, attention: 0, lastActivity: "4 min ago" },
  { id: "bow-river-chat", client: "Bow River Plumbing & Heating", name: "Website chat", type: "chat", status: "active", handled30d: 247, attention: 1, lastActivity: "1 h ago" },
  { id: "peak-smile-phone", client: "Peak Smile Dental", name: "Phone receptionist", type: "phone", status: "active", handled30d: 402, attention: 2, lastActivity: "2 min ago" },
  { id: "kensington-chat", client: "Kensington Cuts", name: "Booking chat", type: "chat", status: "draft", handled30d: 0, attention: 0, lastActivity: "In setup" },
  { id: "kensington-social", client: "Kensington Cuts", name: "Instagram & Facebook replies", type: "social", status: "active", handled30d: 188, attention: 1, lastActivity: "12 min ago" },
  { id: "marda-loop-social", client: "Marda Loop Bistro", name: "Social DMs & post drafts", type: "social", status: "testing", handled30d: 41, attention: 0, lastActivity: "3 h ago" },
  { id: "foothills-chat", client: "Foothills Auto Care", name: "Website chat (trial)", type: "chat", status: "testing", handled30d: 37, attention: 3, lastActivity: "20 min ago" },
];

export const AGENT_GRAPH = {
  nodes: [
    { id: "trigger", type: "axion", position: { x: 0, y: 120 }, data: { kind: "trigger", label: "Incoming call", detail: "(403) 555-0100" } },
    { id: "kb", type: "axion", position: { x: 210, y: 210 }, data: { kind: "memory", label: "Business info", detail: "Hours · prices · FAQs" } },
    { id: "hours", type: "axion", position: { x: 210, y: 40 }, data: { kind: "condition", label: "Open now?", detail: "Business hours" } },
    { id: "llm", type: "axion", position: { x: 420, y: 120 }, data: { kind: "model", label: "Answer & qualify", detail: "Voice AI" } },
    { id: "branch", type: "axion", position: { x: 630, y: 120 }, data: { kind: "condition", label: "Emergency?", detail: "No heat / active leak" } },
    { id: "book", type: "axion", position: { x: 840, y: 30 }, data: { kind: "tool", label: "Book appointment", detail: "Google Calendar" } },
    { id: "notify", type: "axion", position: { x: 840, y: 220 }, data: { kind: "tool", label: "Text the owner", detail: "SMS" } },
  ],
  edges: [
    { id: "e1", source: "trigger", target: "hours" },
    { id: "e2", source: "trigger", target: "kb" },
    { id: "e3", source: "hours", target: "llm" },
    { id: "e4", source: "kb", target: "llm" },
    { id: "e5", source: "llm", target: "branch" },
    { id: "e6", source: "branch", target: "book", label: "no" },
    { id: "e7", source: "branch", target: "notify", label: "yes" },
  ],
};

export const RUN_LOGS = [
  { t: "00:00.000", level: "info", step: "call", msg: "Incoming call from (403) 555-0142 · after hours" },
  { t: "00:01.120", level: "info", step: "greet", msg: "Greeting played: Bow River Plumbing & Heating" },
  { t: "00:09.430", level: "info", step: "intent", msg: "Caller: furnace stopped working → service request" },
  { t: "00:09.431", level: "info", step: "rules", msg: "Not an emergency (heat partially working) → offer booking" },
  { t: "00:15.880", level: "info", step: "calendar", msg: "Slots offered: Tue 8:00 am, Tue 1:00 pm" },
  { t: "00:24.010", level: "info", step: "book", msg: "Booked Tue 8:00 am · Furnace repair · Tuscany" },
  { t: "00:24.600", level: "info", step: "sms", msg: "Confirmation text sent to customer" },
  { t: "00:24.900", level: "info", step: "sms", msg: "Summary texted to owner" },
  { t: "00:25.010", level: "info", step: "done", msg: "Call complete · 1m 32s" },
];

export const SOCIAL_AGENT_GRAPH = {
  nodes: [
    { id: "trigger", type: "axion", position: { x: 0, y: 40 }, data: { kind: "trigger", label: "New DM or comment", detail: "Instagram · Facebook" } },
    { id: "schedule", type: "axion", position: { x: 0, y: 240 }, data: { kind: "trigger", label: "Weekly post plan", detail: "Mondays 9:00 am" } },
    { id: "kb", type: "axion", position: { x: 210, y: 140 }, data: { kind: "memory", label: "Business info", detail: "Services · prices · tone" } },
    { id: "sensitive", type: "axion", position: { x: 210, y: 0 }, data: { kind: "condition", label: "Complaint or sensitive?", detail: "Refunds · upset · health" } },
    { id: "llm", type: "axion", position: { x: 420, y: 60 }, data: { kind: "model", label: "Reply & qualify", detail: "AI model" } },
    { id: "book", type: "axion", position: { x: 640, y: 0 }, data: { kind: "tool", label: "Book appointment", detail: "Google Calendar" } },
    { id: "notify", type: "axion", position: { x: 640, y: 130 }, data: { kind: "tool", label: "Flag to owner", detail: "SMS + inbox" } },
    { id: "draft", type: "axion", position: { x: 420, y: 240 }, data: { kind: "model", label: "Draft posts", detail: "From photos & offers" } },
    { id: "approve", type: "axion", position: { x: 640, y: 260 }, data: { kind: "tool", label: "Owner approves", detail: "Then schedules" } },
  ],
  edges: [
    { id: "e1", source: "trigger", target: "sensitive" },
    { id: "e2", source: "kb", target: "llm" },
    { id: "e3", source: "sensitive", target: "llm", label: "no" },
    { id: "e4", source: "sensitive", target: "notify", label: "yes" },
    { id: "e5", source: "llm", target: "book" },
    { id: "e6", source: "schedule", target: "draft" },
    { id: "e7", source: "kb", target: "draft" },
    { id: "e8", source: "draft", target: "approve" },
  ],
};

export const SOCIAL_RUN_LOGS = [
  { t: "00:00.000", level: "info", step: "dm", msg: "Instagram DM from @yyc.jess: \"do you have anything open saturday for a cut + colour?\"" },
  { t: "00:00.410", level: "info", step: "rules", msg: "Not sensitive → AI reply" },
  { t: "00:01.920", level: "info", step: "calendar", msg: "Slots offered: Sat 10:30 am, Sat 2:00 pm (cut + colour, 2.5 h)" },
  { t: "00:41.300", level: "info", step: "dm", msg: "Customer picked Sat 10:30 am, shared phone number" },
  { t: "00:42.050", level: "info", step: "book", msg: "Booked Sat 10:30 am · Cut + colour · with Maya" },
  { t: "00:42.600", level: "info", step: "sms", msg: "Confirmation text sent (customer opted in)" },
  { t: "00:42.900", level: "info", step: "inbox", msg: "New lead added to inbox" },
  { t: "00:43.010", level: "info", step: "done", msg: "Conversation complete · 43 s" },
];

export const ALL_REQUESTS = [
  { id: "R-1044", client: "Foothills Auto Care", type: "Assistant", subject: "Assistant gave wrong Saturday hours", priority: "high", status: "open", assignee: "Om Admin", updated: "20 min ago" },
  { id: "R-1043", client: "Peak Smile Dental", type: "Assistant", subject: "Add Dr. Lee to the booking options", priority: "normal", status: "open", assignee: "Om Admin", updated: "1 h ago" },
  { id: "R-1042", client: "Bow River Plumbing & Heating", type: "Website change", subject: "Add financing info to Water Heaters page", priority: "normal", status: "in progress", assignee: "Ni Admin", updated: "2 h ago" },
  { id: "R-1040", client: "Marda Loop Bistro", type: "Question", subject: "Can the chat take catering orders?", priority: "low", status: "open", assignee: "Unassigned", updated: "Yesterday" },
];

export const SALES_LEADS = [
  { id: "AX-418230", name: "Nadia Q.", business: "Nadia's Nail Studio", contact: "(403) 555-0155", interest: "Website + AI assistant", status: "new", source: "Website chat", date: "Today" },
  { id: "AX-417902", name: "Ben T.", business: "Crowfoot Physio", contact: "ben@example.com", interest: "AI phone receptionist", status: "call booked", source: "Contact form", date: "Yesterday" },
  { id: "AX-417655", name: "Ava M.", business: "Inglewood Pet Grooming", contact: "(587) 555-0166", interest: "Google reviews", status: "proposal sent", source: "Referral", date: "Nov 26" },
];

export const CAMPAIGNS = [
  { id: "m1", name: "Bow River — furnace tune-up promo", client: "Bow River Plumbing & Heating", status: "running", channels: ["Email", "Facebook"], reach: 1840, results: "23 bookings" },
  { id: "m2", name: "Peak Smile — new patient special", client: "Peak Smile Dental", status: "scheduled", channels: ["Instagram", "Google"], reach: 0, results: "—" },
  { id: "m3", name: "Oculon Studio — Calgary small business tips", client: "Oculon Studio (us)", status: "running", channels: ["LinkedIn", "Email"], reach: 960, results: "4 leads" },
];

export const ADMIN_STATS = [
  { label: "Monthly recurring revenue", value: "$1,394", delta: "+$498 this month" },
  { label: "Active clients", value: "5", delta: "+2 this month" },
  { label: "AI & phone costs (30d)", value: "$212", delta: "15% of revenue" },
  { label: "Open requests", value: "4", delta: "1 high priority" },
];

export const AUDIT_LOG = [
  { when: "Today 1:02 pm", who: "Ni Admin", action: "Signed in", target: "" },
  { when: "Today 12:40 pm", who: "Om Admin", action: "Updated assistant", target: "Foothills Auto Care · Website chat" },
  { when: "Yesterday", who: "Ni Admin", action: "Changed plan", target: "Bow River → Growth + Phone" },
];

export const USAGE_SERIES = Array.from({ length: 30 }, (_, i) => {
  const d = new Date(Date.UTC(2026, 10, 1 + i));
  return {
    date: d.toISOString().slice(5, 10),
    revenue: Math.round(30 + i * 1.6 + (i % 7) * 3),
    cost: Math.round(4 + 3 * Math.sin(i / 3) + i * 0.15),
    conversations: Math.round(40 + 15 * Math.sin(i / 4) + i * 1.5),
  };
});
