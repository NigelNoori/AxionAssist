export const SITE = {
  name: "Oculon Studio",
  tagline: "Vision in Motion. Intelligence at Work.",
  url: process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
  description:
    "Calgary-based studio: custom websites with 3D & motion, and AI agents that answer calls, chats and reviews 24/7. Serving Calgary, Canada and beyond.",
  email: "hello@oculonstudio.com",
  phone: "(403) 000-0000", // TODO(content): real business number
  location: "Calgary, Alberta",
  serviceArea: "Calgary and area, with clients across Canada and beyond",
  social: {
    facebook: "https://facebook.com/oculonstudio",
    instagram: "https://instagram.com/oculonstudio",
    linkedin: "https://www.linkedin.com/company/oculonstudio",
  },
} as const;

export const MARKETING_NAV = [
  { label: "Services", href: "/services" },
  { label: "Web Engineering", href: "/services/websites" },
  { label: "AI Agents", href: "/services#ai-agents" },
  { label: "Pricing", href: "/pricing" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
] as const;
