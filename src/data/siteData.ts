export type ShowcaseCategory = "All" | "3D & Parallax" | "AI Agents" | "Business & SaaS";

export interface CapabilityItem {
  id: string;
  index: string;
  title: string;
  description: string;
  deliverables: string[];
  iconName: "box" | "layers" | "bot" | "globe" | "sparkles" | "cpu";
}

export interface ShowcaseProject {
  id: string;
  title: string;
  client: string;
  category: Exclude<ShowcaseCategory, "All">;
  summary: string;
  outcome: string;
  timeline: string;
  image: string;
  stack: string[];
  challenge: string;
  solution: string;
  metrics: { label: string; value: string }[];
}

export interface ProcessStep {
  number: string;
  title: string;
  subtitle: string;
  deliverables: string[];
  duration: string;
  iconName: "compass" | "layers" | "code" | "rocket";
}

export interface PricingTier {
  id: string;
  name: string;
  tagline: string;
  priceRange: string;
  timeline: string;
  featured?: boolean;
  includes: string[];
  ctaLabel: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  metric: string;
  context: string;
  rating: number;
}

export interface InsightArticle {
  id: string;
  title: string;
  category: string;
  readTime: string;
  published: string;
  excerpt: string;
  visualType: "spatial" | "agents" | "performance";
  sections: { heading: string; body: string }[];
}

export const GENERATED_IMAGES = {
  aetherEv: "/src/assets/images/showcase_aether_ev_turquoise_1795816188468.jpg",
  vanguardLegal: "/src/assets/images/showcase_vanguard_legal_turquoise_1795816189513.jpg",
  kinetixArch: "/src/assets/images/showcase_kinetix_arch_turquoise_1795816190135.jpg",
  pulseflowSaas: "/src/assets/images/showcase_pulseflow_saas_turquoise_1795816190686.jpg",
  studioWorkstation: "/src/assets/images/studio_workstation_turquoise_1795816191269.jpg",
  closingCorridor: "/src/assets/images/closing_corridor_turquoise_1795816191557.jpg",
} as const;

export const CAPABILITIES: CapabilityItem[] = [
  {
    id: "3d-webgl",
    index: "01",
    title: "3D & WebGL Websites",
    description:
      "Interactive Three.js & Spline scenes, real-time product configurators, and custom GLSL shaders engineered to run at a locked 60FPS.",
    deliverables: ["Three.js & WebGL", "Real-Time Configurators", "Custom Shaders"],
    iconName: "box",
  },
  {
    id: "parallax-motion",
    index: "02",
    title: "Parallax & Motion Design",
    description:
      "Scroll-driven editorial storytelling, multi-layer depth choreography, and fluid GPU-accelerated micro-interactions that hold attention.",
    deliverables: ["Inertial Scroll", "Spatial Choreography", "60FPS Micro-UI"],
    iconName: "layers",
  },
  {
    id: "custom-ai-agents",
    index: "03",
    title: "Custom AI Agents",
    description:
      "24/7 autonomous voice and chat agents, private RAG knowledge assistants, and CRM-integrated workflows that qualify leads and book calls.",
    deliverables: ["Voice & Chat Agents", "RAG Knowledge Bases", "CRM Automation"],
    iconName: "bot",
  },
  {
    id: "business-sites",
    index: "04",
    title: "High-Converting Business Sites",
    description:
      "Flagship web platforms for SaaS, luxury real estate, fintech, and enterprise brands engineered around measurable conversion lift.",
    deliverables: ["Conversion Architecture", "Sub-Second Load", "Enterprise SEO"],
    iconName: "globe",
  },
  {
    id: "portfolios-ecommerce",
    index: "05",
    title: "Interactive Portfolios & E-Commerce",
    description:
      "Bespoke headless storefronts and kinetic creator flagships blending tactile product previews with frictionless checkout flows.",
    deliverables: ["3D Product Previews", "Headless Commerce", "Kinetic Lookbooks"],
    iconName: "sparkles",
  },
  {
    id: "fullstack-saas",
    index: "06",
    title: "Full-Stack Web Apps & SaaS",
    description:
      "Scalable Next.js and React platforms, real-time telemetry dashboards, and resilient API integrations built with full source ownership.",
    deliverables: ["React & Next.js", "API Orchestration", "Cloud Architecture"],
    iconName: "cpu",
  },
];

export const SHOWCASE_PROJECTS: ShowcaseProject[] = [
  {
    id: "aether-ev",
    title: "Aether EV Configurator",
    client: "Aether Mobility",
    category: "3D & Parallax",
    summary:
      "Real-time 3D hypercar showcase with scroll-linked camera choreography, live material finishes, and instant reservation capture.",
    outcome: "+210% Lead Capture in 90 Days",
    timeline: "5 Weeks",
    image: GENERATED_IMAGES.aetherEv,
    stack: ["Three.js", "React 19", "GLSL Shaders", "Stripe Reservations"],
    challenge:
      "Aether Mobility needed a digital showroom capable of communicating bespoke carbon-ceramic finishes and aerodynamic detail before physical fleet delivery.",
    solution:
      "We built a physically based 3D WebGL configurator paired with scroll-choreographed camera sweeps and an embedded financing qualification agent.",
    metrics: [
      { label: "Reservation Lead Lift", value: "+210%" },
      { label: "Avg. Session Dwell", value: "4m 42s" },
      { label: "Desktop Frame Rate", value: "60 FPS" },
    ],
  },
  {
    id: "vanguard-legal",
    title: "Vanguard Legal AI Concierge",
    client: "Vanguard & Sterling LLP",
    category: "AI Agents",
    summary:
      "Autonomous intake & case-triage AI concierge integrated seamlessly into an architectural dark-luxury firm flagship.",
    outcome: "18 hrs/wk Partner Intake Saved",
    timeline: "4 Weeks",
    image: GENERATED_IMAGES.vanguardLegal,
    stack: ["Custom LLM Agent", "RAG Citations", "HubSpot Sync", "Next.js"],
    challenge:
      "High-net-worth corporate inquiries waited up to 14 hours for initial conflict checks and partner routing across three time zones.",
    solution:
      "Engineered a private, compliance-guarded autonomous intake agent that qualifies matter scope in under 90 seconds and books verified partner briefings.",
    metrics: [
      { label: "Response Speed", value: "< 4 sec" },
      { label: "Weekly Time Saved", value: "18 hrs" },
      { label: "Qualified Consults", value: "+145%" },
    ],
  },
  {
    id: "kinetix-arch",
    title: "Kinetix Architecture Studio",
    client: "Kinetix Spatial Group",
    category: "3D & Parallax",
    summary:
      "Horizontal-scroll parallax portfolio with depth-layered architectural elevations, spatial transitions, and daylight simulation.",
    outcome: "3.8x Visitor Dwell Time",
    timeline: "6 Weeks",
    image: GENERATED_IMAGES.kinetixArch,
    stack: ["WebGL Depth Maps", "Inertial Scroll", "Motion", "Edge CDN"],
    challenge:
      "Static PDF decks failed to convey the monumental scale and cantilevered materiality of Kinetix's museum and civic commissions.",
    solution:
      "Crafted a kinetic architectural archive with depth-mapped elevation transitions, 99 Lighthouse performance, and interactive blueprint inspection.",
    metrics: [
      { label: "Dwell Time Growth", value: "3.8x" },
      { label: "Lighthouse Score", value: "99 / 100" },
      { label: "RFP Inquiries", value: "+128%" },
    ],
  },
  {
    id: "pulseflow-saas",
    title: "PulseFlow SaaS Platform",
    client: "PulseFlow Telemetry",
    category: "Business & SaaS",
    summary:
      "High-converting B2B flagship and interactive product sandbox with live 3D infrastructure visualization and AI sales routing.",
    outcome: "+164% Enterprise Demo Velocity",
    timeline: "7 Weeks",
    image: GENERATED_IMAGES.pulseflowSaas,
    stack: ["TypeScript", "Interactive Canvas", "AI Lead Router", "Segment"],
    challenge:
      "Enterprise CTOs bounced from dense technical documentation without grasping PulseFlow's distributed pipeline architecture.",
    solution:
      "Replaced static diagrams with an interactive 3D prism topology explorer and a live AI ROI estimator synced directly to Salesforce.",
    metrics: [
      { label: "Enterprise Demos", value: "+164%" },
      { label: "Pipeline Value", value: "$3.2M" },
      { label: "First Input Delay", value: "14 ms" },
    ],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Discovery & AI Strategy",
    subtitle: "Mapping user journeys, 3D concepts & automation goals.",
    deliverables: ["Conversion Architecture", "3D Art Direction", "AI Workflow Blueprint"],
    duration: "Week 1",
    iconName: "compass",
  },
  {
    number: "02",
    title: "Interactive UI/UX & 3D Prototyping",
    subtitle: "High-contrast design systems, motion choreography & live staging.",
    deliverables: ["Interactive Figma Flows", "WebGL Scene Prototypes", "Motion Storyboards"],
    duration: "Week 2–3",
    iconName: "layers",
  },
  {
    number: "03",
    title: "Full-Stack & AI Agent Engineering",
    subtitle: "Clean TypeScript architecture, WebGL optimization & custom LLM training.",
    deliverables: ["60FPS 3D Production Code", "RAG & Voice/Chat Agents", "CRM & API Integrations"],
    duration: "Week 3–5",
    iconName: "code",
  },
  {
    number: "04",
    title: "Launch, Scale & 24/7 Optimization",
    subtitle: "Zero-downtime deployment, conversion telemetry & continuous tuning.",
    deliverables: ["99+ Lighthouse Audit", "Agent Eval Benchmarks", "Full Source Handover"],
    duration: "Week 6+",
    iconName: "rocket",
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: "flagship-3d",
    name: "Flagship 3D & Motion Web",
    tagline: "For ambitious brands launching an unforgettable interactive web presence.",
    priceRange: "$18k – $38k",
    timeline: "4–6 weeks delivery",
    includes: [
      "Custom Three.js / WebGL centerpiece & shaders",
      "Multi-layer parallax & 60FPS motion system",
      "Editorial brand identity & responsive UI",
      "99+ Lighthouse speed & technical SEO",
      "100% full source-code ownership",
    ],
    ctaLabel: "Scope 3D Website",
  },
  {
    id: "flagship-ai-suite",
    name: "Flagship Platform + AI Agent",
    tagline: "Our signature combination: cinematic 3D web architecture fused with an autonomous AI sales & support agent.",
    priceRange: "$35k – $68k",
    timeline: "6–8 weeks delivery",
    featured: true,
    includes: [
      "Everything in Flagship 3D & Motion Web",
      "Custom-trained 24/7 AI lead & booking agent",
      "Private RAG knowledge base & CRM integration",
      "Interactive ROI calculator or 3D configurator",
      "30-day post-launch conversion tuning & SLA",
    ],
    ctaLabel: "Launch Full Flagship",
  },
  {
    id: "autonomous-ai",
    name: "Custom Autonomous AI Systems",
    tagline: "Dedicated AI engineering for teams automating intake, voice, or complex internal ops.",
    priceRange: "$12k – $28k",
    timeline: "3–5 weeks delivery",
    includes: [
      "Multi-step voice & chat autonomous agents",
      "CRM, calendar & internal API tool-calling",
      "Guardrails, citations & human handoff workflows",
      "Real-time analytics & latency optimization",
      "Dedicated private cloud deployment",
    ],
    ctaLabel: "Build Custom AI Agent",
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "marcus-aether",
    quote:
      "Axoin Assist transformed our launch from a static spec sheet into a real-time 3D showroom that qualifies buyers around the clock. Within ninety days our reservation pipeline more than tripled while our engineering team stayed focused on the vehicle.",
    author: "Marcus Vance",
    role: "Founder & CEO",
    company: "Aether Mobility",
    metric: "+210% Lead Capture",
    context: "90-day post-launch verified CRM attribution",
    rating: 5,
  },
  {
    id: "elena-vanguard",
    quote:
      "Our partners were skeptical an AI concierge could match the discretion expected by institutional clients. Axoin built a private intake agent that handles complex conflict screening in seconds and saves our senior team 18 hours every week.",
    author: "Elena Rostova",
    role: "Managing Partner",
    company: "Vanguard & Sterling LLP",
    metric: "18 hrs/wk Saved",
    context: "Autonomous multi-timezone legal intake",
    rating: 5,
  },
  {
    id: "henrik-kinetix",
    quote:
      "Rarely do you find a studio with equal mastery of editorial typography, WebGL shaders, and sub-second performance. Our new spatial portfolio lifted average dwell time nearly fourfold and directly won two civic commissions.",
    author: "Henrik Lindholm",
    role: "Principal Architect",
    company: "Kinetix Spatial Group",
    metric: "3.8x Dwell Time",
    context: "99/100 mobile & desktop Lighthouse score",
    rating: 5,
  },
  {
    id: "devon-pulseflow",
    quote:
      "Enterprise buyers finally understood our architecture in thirty seconds instead of thirty slides. Pairing the interactive 3D platform preview with Axoin's custom AI qualification flow increased qualified enterprise demos by 164%.",
    author: "Devon Alverez",
    role: "VP of Growth",
    company: "PulseFlow Telemetry",
    metric: "+164% Demo Velocity",
    context: "$3.2M enterprise pipeline in Q1–Q2",
    rating: 5,
  },
];

export const TECH_STACK_ITEMS: { title: string; detail: string }[] = [
  { title: "Next.js / React / Three.js", detail: "GPU-accelerated WebGL & TypeScript core" },
  { title: "Custom OpenAI / Claude / Gemini Agents", detail: "Tool-calling, RAG & multi-agent orchestration" },
  { title: "GSAP & Framer Motion", detail: "Physics-based scroll & micro-interaction craft" },
  { title: "Spline & Blender 3D", detail: "Bespoke lighting, materials & compressed GLB pipelines" },
  { title: "CRM & Voice AI Integrations", detail: "HubSpot, Salesforce, Stripe & low-latency voice" },
  { title: "Enterprise SEO & Speed", detail: "99+ Core Web Vitals & edge global delivery" },
];

export const INSIGHTS_ARTICLES: InsightArticle[] = [
  {
    id: "3d-parallax-dwell-time",
    title: "How 3D & Parallax Websites Increase Visitor Dwell Time by 3x",
    category: "3D & Spatial Web",
    readTime: "5 min read",
    published: "November 2026",
    excerpt:
      "Why tactile depth, scroll-linked camera choreography, and interactive product geometry outperform flat templates in high-ticket B2B conversion.",
    visualType: "spatial",
    sections: [
      {
        heading: "Depth Creates Immediate Category Authority",
        body: "When an enterprise buyer lands on a flagship product page, visual craft acts as a proxy for engineering rigor. Interactive 3D geometry lets prospects inspect materiality and spatial hierarchy in seconds—creating tactile curiosity that static hero banners cannot replicate.",
      },
      {
        heading: "Choreographing Scroll Without Hijacking Control",
        body: "The secret to high-converting parallax is restraint. We map camera angles and depth layers smoothly to natural scroll progress using exponential damping, keeping frame times under 16ms so navigation always feels weightless and responsive.",
      },
      {
        heading: "Measurable Pipeline Impact",
        body: "Across 120+ shipped platforms, pairing an interactive 3D hero focal point with a clear single-step conversion path drives a 2.8x to 3.8x increase in qualified session duration and substantially higher demo completion rates.",
      },
    ],
  },
  {
    id: "custom-ai-agents-24-7",
    title: "Deploying Custom AI Agents That Qualify & Close Leads 24/7",
    category: "Autonomous AI",
    readTime: "4 min read",
    published: "October 2026",
    excerpt:
      "Moving past scripted chatbots: how private RAG pipelines, deterministic tool-calling, and instant calendar routing turn website traffic into booked revenue.",
    visualType: "agents",
    sections: [
      {
        heading: "Why Generic Chat Widgets Fail High-Value Buyers",
        body: "Static decision-tree bots frustrate founders and enterprise buyers. Modern autonomous agents ingest your live pricing logic, case studies, and technical documentation so every answer reflects senior solutions-architect depth.",
      },
      {
        heading: "Zero-Friction Qualification & CRM Sync",
        body: "Instead of forcing prospects through twelve-field forms, an Axoin AI agent gathers project scope, timeline, and budget naturally in three conversational turns—then writes structured records directly into HubSpot or Salesforce.",
      },
      {
        heading: "Guardrails & Measurable ROI",
        body: "Every agent ships with citation grounding, strict topic boundaries, and seamless human escalation. Most clients reclaim 15 to 25 hours per week of manual sales triage within the first thirty days.",
      },
    ],
  },
  {
    id: "modern-web-stack-2026",
    title: "The 2026 Modern Web Stack: Balancing Heavy Motion With 99+ Speed",
    category: "Web Architecture",
    readTime: "6 min read",
    published: "October 2026",
    excerpt:
      "Our production blueprint for combining real-time WebGL scenes, editorial typography, and AI endpoints while keeping Largest Contentful Paint under 1.1 seconds.",
    visualType: "performance",
    sections: [
      {
        heading: "Compositor-Only Motion Discipline",
        body: "Every animation on an Axoin Assist flagship targets exclusively GPU compositor properties—transform and opacity—avoiding layout thrash completely even during complex scroll sequences.",
      },
      {
        heading: "Procedural Geometry & Smart Hardware Detection",
        body: "Instead of forcing visitors to download 40MB unoptimized 3D meshes, we combine procedural Three.js geometry, instanced rendering, and hardware-adaptive pixel ratios so scenes boot instantaneously on both M4 desktops and mobile browsers.",
      },
      {
        heading: "Edge-Ready Full-Stack Delivery",
        body: "Static assets stream from global edge nodes while AI agent endpoints run server-side with low-latency streaming, ensuring zero secret exposure and consistent 99+ Lighthouse scores.",
      },
    ],
  },
];

export const QUICK_AI_PROMPTS = [
  "Estimate my 3D website",
  "How do AI agents save 20hrs/wk?",
  "Book a discovery call",
] as const;
