export const SITE = {
  name: "Axion Assist",
  url: process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
  description:
    "Axion Assist builds high-converting 3D websites, full-stack platforms and custom autonomous AI agents — plus a platform to chat with AI, build agents and ship sites.",
  email: "hello@axionassist.com",
  location: "Edmonton, Alberta, Canada",
  social: {
    x: "https://x.com/axionassist",
    linkedin: "https://www.linkedin.com/company/axionassist",
    github: "https://github.com/NigelNoori/AxionAssist",
    instagram: "https://instagram.com/axionassist",
  },
} as const;

export const MARKETING_NAV = [
  { label: "Services", href: "/services" },
  { label: "AI Agents", href: "/services/ai-agents" },
  { label: "Work", href: "/work" },
  { label: "Pricing", href: "/pricing" },
  { label: "Integrations", href: "/integrations" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
] as const;
