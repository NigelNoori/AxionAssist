import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { ThemeProvider, themeInitScript } from "@/components/theme/ThemeProvider";
import { SITE } from "@/lib/site";
import { Translator } from "@/components/i18n/Translator";
import { langInitScript } from "@/lib/i18n/config";
import "./globals.css";

// Self-hosted variable fonts (no runtime calls to Google — better for privacy & the VPS build).
// Space Grotesk = headings · Inter = body/UI · JetBrains Mono = code & AI output. All SIL OFL 1.1.
const inter = localFont({
  src: "../fonts/inter-latin-wght-normal.woff2",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
});
const spaceGrotesk = localFont({
  src: "../fonts/space-grotesk-latin-wght-normal.woff2",
  variable: "--font-space-grotesk",
  weight: "300 700",
  display: "swap",
});
// Farsi (Arabic script) — only downloaded when Farsi text is on the page.
const vazirmatn = localFont({
  src: "../fonts/vazirmatn-arabic-wght-normal.woff2",
  variable: "--font-vazirmatn",
  weight: "100 900",
  display: "swap",
  preload: false,
});
const jetbrainsMono = localFont({
  src: "../fonts/jetbrains-mono-latin-wght-normal.woff2",
  variable: "--font-jetbrains-mono",
  weight: "100 800",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Axion Assist — Websites & AI Assistants for Calgary Small Businesses",
    template: "%s · Axion Assist",
  },
  description: SITE.description,
  applicationName: SITE.name,
  openGraph: {
    type: "website",
    siteName: SITE.name,
    title: "Axion Assist — Websites & AI Assistants for Calgary Small Businesses",
    description: SITE.description,
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#070709" },
    { media: "(prefers-color-scheme: light)", color: "#F5F8F8" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en-CA"
      suppressHydrationWarning
      className={`scroll-smooth ${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} ${vazirmatn.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script dangerouslySetInnerHTML={{ __html: langInitScript }} />
      </head>
      <body className="font-sans bg-[#F5F8F8] dark:bg-[#070709] text-[#0B1215] dark:text-[#F4F4F6] antialiased selection:bg-[#00E5D1]/30 selection:text-[#070709] dark:selection:text-white transition-colors duration-200">
        <ThemeProvider>{children}</ThemeProvider>
        <Translator />
      </body>
    </html>
  );
}
