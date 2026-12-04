"use client";

import Link from "next/link";
import { useState } from "react";
import { OculonLogo } from "@/components/brand/OculonLogo";
import { SITE } from "@/lib/site";

const COLUMNS = [
  {
    title: "Services",
    links: [
      { label: "Web Engineering", href: "/services/websites" },
      { label: "Website Chatbot", href: "/services/ai-chatbots" },
      { label: "Phone & SMS Receptionist", href: "/services/ai-receptionist" },
      { label: "Review & Reputation Agent", href: "/services/google-reviews" },
      { label: "Social Media Agent", href: "/services/social-media" },
      { label: "Marketing & Follow-Up Agent", href: "/services/ai-follow-up" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Pricing", href: "/pricing" },
      { label: "Blog", href: "/blog" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Clients",
    links: [
      { label: "Client login", href: "/login" },
      { label: "Book a free call", href: "/book" },
    ],
  },
];

export function SiteFooter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<{ ok: boolean; msg: string } | null>(null);
  const [busy, setBusy] = useState(false);

  async function subscribe(e: React.FormEvent) {
    e.preventDefault();
    setStatus(null);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setStatus({ ok: false, msg: "Enter a valid email address." });
      return;
    }
    setBusy(true);
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Subscription failed.");
      setStatus({ ok: true, msg: data.message });
      setEmail("");
    } catch (err) {
      setStatus({ ok: false, msg: err instanceof Error ? err.message : "Could not subscribe." });
    } finally {
      setBusy(false);
    }
  }

  return (
    <footer className="mt-16 border-t border-[#D5E1E3] dark:border-[#22222C] bg-[#ECF2F3] dark:bg-[#060608] transition-colors">
      <div className="max-w-[1320px] mx-auto px-6 lg:px-10 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4 space-y-5">
            <OculonLogo size="md" />
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#007A70] dark:text-[#00E5D1]">Vision in Motion. Intelligence at Work.</p>
            <p className="text-sm text-slate-600 dark:text-zinc-400 leading-relaxed max-w-xs">
              Websites and AI assistants for local small businesses. Based in {SITE.location}, serving {SITE.serviceArea}.
            </p>
            <div className="flex flex-wrap items-center gap-4 font-mono text-xs text-slate-600 dark:text-zinc-400">
              <a href={SITE.social.facebook} target="_blank" rel="noreferrer" className="hover:text-[#007A70] dark:hover:text-[#00E5D1]">Facebook</a>
              <a href={SITE.social.instagram} target="_blank" rel="noreferrer" className="hover:text-[#007A70] dark:hover:text-[#00E5D1]">Instagram</a>
              <a href={SITE.social.linkedin} target="_blank" rel="noreferrer" className="hover:text-[#007A70] dark:hover:text-[#00E5D1]">LinkedIn</a>
              <span>{SITE.phone}</span>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {COLUMNS.map((col) => (
              <div key={col.title}>
                <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-[#0B1215] dark:text-zinc-300 mb-4">{col.title}</h3>
                <ul className="space-y-2.5 text-sm text-slate-600 dark:text-zinc-400">
                  {col.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="hover:text-[#0B1215] dark:hover:text-white transition-colors">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-[#0B1215] dark:text-zinc-300">Monthly tips</h3>
            <p className="text-xs text-slate-600 dark:text-zinc-400 leading-relaxed">
              One short email a month with tips to get more customers online.
            </p>
            <form onSubmit={subscribe} className="flex items-center gap-2">
              <label htmlFor="footer-email" className="sr-only">Email address</label>
              <input
                id="footer-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="flex-1 min-w-0 rounded-xl bg-white dark:bg-[#111116] border border-[#D5E1E3] dark:border-[#22222C] focus:border-[#008A7E] dark:focus:border-[#00E5D1] px-3.5 py-2.5 text-sm outline-none"
              />
              <button
                type="submit"
                disabled={busy}
                className="px-4 py-2.5 rounded-xl bg-[#00E5D1] hover:bg-[#26F7E5] text-[#070709] text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer disabled:opacity-60"
              >
                Subscribe
              </button>
            </form>
            {status && (
              <p role="status" className={`text-xs font-mono ${status.ok ? "text-[#007A70] dark:text-[#5CFFF0]" : "text-amber-600 dark:text-amber-400"}`}>
                {status.msg}
              </p>
            )}
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-[#D5E1E3] dark:border-[#22222C] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-600 dark:text-zinc-500">
          <div>© {new Date().getFullYear()} Oculon Studio. All rights reserved. Data hosted in Canada.</div>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-[#0B1215] dark:hover:text-zinc-200">Privacy</Link>
            <Link href="/terms" className="hover:text-[#0B1215] dark:hover:text-zinc-200">Terms</Link>
            <Link href="/cookies" className="hover:text-[#0B1215] dark:hover:text-zinc-200">Cookies</Link>
            <button type="button" onClick={() => window.dispatchEvent(new Event("axion:consent"))} className="hover:text-[#0B1215] dark:hover:text-zinc-200 cursor-pointer">
              Cookie settings
            </button>
            <Link href="/admin/login" className="hover:text-[#0B1215] dark:hover:text-zinc-200">Team login</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
