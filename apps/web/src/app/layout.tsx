import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { ThemeProvider, themeInitScript } from "@/components/theme/ThemeProvider";
import { SITE } from "@/lib/site";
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
const jetbrainsMono = localFont({
  src: "../fonts/jetbrains-mono-latin-wght-normal.woff2",
  variable: "--font-jetbrains-mono",
  weight: "100 800",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Axion Assist — 3D Websites, Platforms & Autonomous AI Agents",
    template: "%s · Axion Assist",
  },
  description: SITE.description,
  applicationName: SITE.name,
  openGraph: {
    type: "website",
    siteName: SITE.name,
    title: "Axion Assist — 3D Websites, Platforms & Autonomous AI Agents",
    description: SITE.description,
  },
  twitter: { card: "summary_large_image" },
  icons: { icon: "/icon.svg" },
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
      lang="en"
      suppressHydrationWarning
      className={`dark scroll-smooth ${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="font-sans bg-[#F5F8F8] dark:bg-[#070709] text-[#0B1215] dark:text-[#F4F4F6] antialiased selection:bg-[#00E5D1]/30 selection:text-[#070709] dark:selection:text-white transition-colors duration-200">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
