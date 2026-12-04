"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { ArrowRight, Menu, X } from "lucide-react";
import { OculonLogo } from "@/components/brand/OculonLogo";
import { MagneticButton } from "@/components/marketing/MagneticButton";
import { MARKETING_NAV } from "@/lib/site";
import { ThemeToggle } from "./ThemeToggle";
import { LanguageSwitcher } from "@/components/i18n/LanguageSwitcher";
import { useMarketing } from "./MarketingShell";

export function SiteHeader() {
  const pathname = usePathname();
  const { openQuote } = useMarketing();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/"));

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled || open
          ? "bg-[#F5F8F8]/88 dark:bg-[#070709]/85 backdrop-blur-xl border-b border-[#D5E1E3] dark:border-[#22222C]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      {/* Scroll progress line */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: progress }}
        className="absolute start-0 end-0 bottom-[-1px] h-[2px] origin-left bg-gradient-to-r from-[#008A7E] via-[#00E5D1] to-[#5CFFF0]"
      />
      <div className="max-w-[1320px] mx-auto px-5 sm:px-6 lg:px-10 h-[72px] flex items-center justify-between gap-6">
        <Link href="/" aria-label="Oculon Studio home" className="shrink-0 rounded-lg">
          <OculonLogo size="md" />
        </Link>

        <nav aria-label="Primary" className="hidden xl:flex items-center gap-7 text-[13.5px] font-medium text-slate-600 dark:text-zinc-300">
          {MARKETING_NAV.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={`group relative py-1 whitespace-nowrap transition-colors duration-200 hover:text-[#0B1215] dark:hover:text-white ${
                isActive(link.href) ? "text-[#0B1215] dark:text-white" : ""
              }`}
            >
              {link.label}
              <span
                aria-hidden="true"
                className={`absolute start-0 -bottom-0.5 h-[1.5px] w-full origin-left bg-[#008A7E] dark:bg-[#00E5D1] transition-transform duration-200 ${
                  isActive(link.href) ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                }`}
              />
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <LanguageSwitcher />
          <ThemeToggle />
          <Link
            href="/login"
            className="hidden md:inline-flex px-3 py-2 text-[13.5px] font-medium text-slate-700 dark:text-zinc-300 hover:text-[#007A70] dark:hover:text-[#00E5D1] transition-colors"
          >
            Client login
          </Link>
          <div className="hidden sm:block">
            <MagneticButton variant="outline" size="sm" onClick={() => openQuote()}>
              Free Quote
            </MagneticButton>
          </div>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="xl:hidden w-10 h-10 rounded-full border border-[#D5E1E3] dark:border-[#22222C] bg-white dark:bg-[#111116] text-[#0B1215] dark:text-zinc-200 flex items-center justify-center cursor-pointer"
          >
            {open ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="xl:hidden border-t border-[#D5E1E3] dark:border-[#22222C] bg-white/95 dark:bg-[#0B0B10]/95 backdrop-blur-2xl px-6 py-5 space-y-4">
          <nav aria-label="Mobile" className="grid grid-cols-2 gap-x-3 gap-y-1">
            {[...MARKETING_NAV, { label: "Blog", href: "/blog" }, { label: "Contact", href: "/contact" }, { label: "Client login", href: "/login" }].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="py-2.5 text-[15px] text-slate-700 dark:text-zinc-200 hover:text-[#007A70] dark:hover:text-[#00E5D1]"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="pt-3 border-t border-[#D5E1E3] dark:border-[#22222C]">
            <MagneticButton variant="primary" className="w-full" onClick={() => openQuote()}>
              Get a Free Quote <ArrowRight className="w-4 h-4" />
            </MagneticButton>
          </div>
        </div>
      )}
    </header>
  );
}
