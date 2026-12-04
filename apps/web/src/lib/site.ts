export const SITE = {
  name: "Axion Assist",
  url: process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
  description:
    "Calgary-based studio building websites and AI assistants for small businesses in Calgary, across Canada and beyond: chat, phone and text receptionists, social media, Google reviews and online booking.",
  email: "hello@axiona.com",
  phone: "(403) 000-0000", // TODO(content): real business number
  location: "Calgary, Alberta",
  serviceArea: "Calgary and area, with clients across Canada and beyond",
  social: {
    facebook: "https://facebook.com/axionassist",
    instagram: "https://instagram.com/axionassist",
    linkedin: "https://www.linkedin.com/company/axionassist",
  },
} as const;

export const MARKETING_NAV = [
  { label: "Websites", href: "/services/websites" },
  { label: "AI Assistants", href: "/services/ai-chatbots" },
  { label: "Phone & Text", href: "/services/ai-receptionist" },
  { label: "Reviews", href: "/services/google-reviews" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
] as const;
