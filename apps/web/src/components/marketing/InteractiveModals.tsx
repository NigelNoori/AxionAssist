"use client";

import { SmsConsent } from "@/components/site/SmsConsent";

import React, { useState } from "react";
import { X, CheckCircle2, ArrowRight, Clock, Layers } from "lucide-react";
import { InsightArticle, ShowcaseProject } from "@/data/siteData";
import { MagneticButton } from "./MagneticButton";
import { AI_AGENTS, WEB_TIERS } from "@/data/marketing";

const QUOTE_OPTIONS = [
  ...WEB_TIERS.map((t) => `Website — ${t.name}`),
  ...AI_AGENTS.map((a) => a.name),
  "Website + AI agent bundle (Founding Client Launch Offer)",
  "Not sure yet",
];

interface ProjectQuoteModalProps {
  isOpen: boolean;
  initialService?: string;
  onClose: () => void;
}

export const ProjectQuoteModal: React.FC<ProjectQuoteModalProps> = ({
  isOpen,
  initialService = "Website + AI assistant",
  onClose,
}) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [service, setService] = useState(initialService);
  const [budget, setBudget] = useState("Not sure yet");
  const [details, setDetails] = useState("");
  const [phone, setPhone] = useState("");
  const [smsConsent, setSmsConsent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<{ referenceId: string } | null>(null);

  React.useEffect(() => {
    if (initialService) setService(initialService);
  }, [initialService]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (name.trim().length < 2) {
      setError("Please enter your full name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, company, phone, smsConsent, service, budget, details }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not send your request.");
      setConfirmation({ referenceId: data.referenceId });
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Submission failed.");
    } finally {
      setSubmitting(false);
    }
  };

  const resetAndClose = () => {
    setConfirmation(null);
    setError(null);
    onClose();
  };

  const inputCls =
    "w-full rounded-xl bg-[#F5F8F8] dark:bg-[#070709] border border-[#D5E1E3] dark:border-[#22222C] focus:border-[#008A7E] dark:focus:border-[#00E5D1] px-3.5 py-2.5 text-sm text-[#0B1215] dark:text-white placeholder:text-slate-600 dark:placeholder:text-zinc-500 outline-none";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Start a project with Oculon Studio"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 dark:bg-black/80 backdrop-blur-md"
      onClick={resetAndClose}
    >
      <div
        className="relative w-full max-w-xl rounded-3xl border border-[#D5E1E3] dark:border-[#22222C] bg-white dark:bg-[#0D0D12] p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={resetAndClose}
          aria-label="Close project quote modal"
          className="absolute top-5 end-5 w-10 h-10 rounded-full border border-[#D5E1E3] dark:border-[#22222C] bg-[#F5F8F8] dark:bg-[#14141B] text-slate-600 dark:text-zinc-400 hover:text-[#0B1215] dark:hover:text-white flex items-center justify-center cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {confirmation ? (
          <div className="py-8 text-center space-y-4">
            <div className="mx-auto w-14 h-14 rounded-full bg-[#00E5D1]/15 border border-[#008A7E]/45 dark:border-[#00E5D1]/50 flex items-center justify-center">
              <CheckCircle2 className="w-7 h-7 text-[#007A70] dark:text-[#00E5D1]" />
            </div>
            <p className="font-mono text-xs text-[#007A70] dark:text-[#00E5D1] tracking-widest uppercase">
              Request received · {confirmation.referenceId}
            </p>
            <h3 className="font-heading text-3xl font-semibold text-[#0B1215] dark:text-white">
              Thanks — we’ve got it!
            </h3>
            <p className="text-sm text-slate-600 dark:text-zinc-300 max-w-md mx-auto leading-relaxed">
              We’ll review your needs and email a clear, fixed-price quote to{" "}
              <span className="text-[#0B1215] dark:text-white font-medium">{email}</span> within one business day.
            </p>
            <div className="pt-4">
              <MagneticButton onClick={resetAndClose}>Done</MagneticButton>
            </div>
          </div>
        ) : (
          <>
            <p className="font-mono text-xs tracking-[0.18em] text-[#007A70] dark:text-[#00E5D1] uppercase">
              Free quote
            </p>
            <h3 className="mt-2 font-heading text-3xl font-semibold text-[#0B1215] dark:text-white">
              Tell us about your business
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-zinc-400">
              Tell us a little about your business and what you need. We’ll send a clear,
              fixed-price quote — no obligation.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-zinc-300 mb-1.5">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-zinc-300 mb-1.5">
                    Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@business.ca"
                    className={inputCls}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-zinc-300 mb-1.5">
                    Interested in
                  </label>
                  <select
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className={inputCls}
                  >
                    {(QUOTE_OPTIONS.includes(service) ? QUOTE_OPTIONS : [service, ...QUOTE_OPTIONS]).map((o) => (
                      <option key={o} value={o}>{o}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-zinc-300 mb-1.5">
                    Budget
                  </label>
                  <select
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className={inputCls}
                  >
                    <option value="Under $1,500">Under $1,500</option>
                    <option value="$1,500 – $3,000">$1,500 – $3,000</option>
                    <option value="$3,000 – $5,000">$3,000 – $5,000</option>
                    <option value="$5,000+">$5,000+</option>
                    <option value="Monthly plan only">Monthly plan only</option>
                    <option value="Not sure yet">Not sure yet</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-zinc-300 mb-1.5">
                    Business name
                  </label>
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Your business"
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-zinc-300 mb-1.5">
                    Phone
                  </label>
                  <input
                    type="tel"
                    autoComplete="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="(403) 555-0123"
                    className={inputCls}
                  />
                </div>
              </div>
              <SmsConsent checked={smsConsent} onChange={setSmsConsent} compact />

              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-zinc-300 mb-1.5">
                  How can we help?
                </label>
                <textarea
                  rows={3}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="What does your business do, and what would you like help with? (e.g. new website, answering calls, more Google reviews)"
                  className={`${inputCls} resize-none`}
                />
              </div>

              {error && <p className="text-xs text-amber-600 dark:text-amber-400">{error}</p>}

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="px-4 py-2.5 text-sm text-slate-600 dark:text-zinc-400 hover:text-[#0B1215] dark:hover:text-white cursor-pointer"
                >
                  Cancel
                </button>
                <MagneticButton type="submit" disabled={submitting}>
                  <span>{submitting ? "Sending…" : "Get my free quote"}</span>
                  <ArrowRight className="w-4 h-4" />
                </MagneticButton>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

interface ShowcaseModalProps {
  project: ShowcaseProject | null;
  onClose: () => void;
  onRequestSimilar: (service: string) => void;
}

export const ShowcaseModal: React.FC<ShowcaseModalProps> = ({
  project,
  onClose,
  onRequestSimilar,
}) => {
  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 dark:bg-black/80 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl rounded-3xl border border-[#D5E1E3] dark:border-[#22222C] bg-white dark:bg-[#0D0D12] overflow-hidden shadow-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-64 sm:h-72 w-full bg-[#111116]">
          <img
            src={project.image}
            alt={project.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D12] via-[#0D0D12]/40 to-transparent" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="absolute top-4 end-4 w-10 h-10 rounded-full bg-black/70 border border-white/15 text-white hover:border-[#00E5D1] flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
          <div className="absolute bottom-5 start-6 end-6">
            <div className="font-mono text-xs text-[#00E5D1] uppercase tracking-wider">
              {project.client} · {project.category} · {project.timeline}
            </div>
            <h3 className="mt-1 font-heading text-3xl font-semibold text-white">{project.title}</h3>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <div className="grid grid-cols-3 gap-4 border-y border-[#D5E1E3] dark:border-[#22222C] py-5">
            {project.metrics.map((m) => (
              <div key={m.label}>
                <div className="font-mono text-2xl sm:text-3xl font-semibold text-[#007A70] dark:text-[#00E5D1] tabular-nums">
                  {m.value}
                </div>
                <div className="mt-1 text-xs text-slate-600 dark:text-zinc-400">{m.label}</div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm leading-relaxed">
            <div>
              <h4 className="font-mono text-xs uppercase tracking-wider text-slate-600 dark:text-zinc-400 mb-2">
                The Challenge
              </h4>
              <p className="text-slate-700 dark:text-zinc-300">{project.challenge}</p>
            </div>
            <div>
              <h4 className="font-mono text-xs uppercase tracking-wider text-slate-600 dark:text-zinc-400 mb-2">
                Oculon Engineering
              </h4>
              <p className="text-slate-700 dark:text-zinc-300">{project.solution}</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-[#D5E1E3] dark:border-[#22222C]">
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-600 dark:text-zinc-400">
              <Layers className="w-3.5 h-3.5 text-[#007A70] dark:text-[#00E5D1]" />
              <span>{project.stack.join(" · ")}</span>
            </div>
            <MagneticButton
              onClick={() => {
                onClose();
                onRequestSimilar(
                  project.category === "AI Agents"
                    ? "Custom Autonomous AI Systems"
                    : "Website + AI assistant"
                );
              }}
            >
              <span>Build Something Similar</span>
              <ArrowRight className="w-4 h-4" />
            </MagneticButton>
          </div>
        </div>
      </div>
    </div>
  );
};

interface ArticleModalProps {
  article: InsightArticle | null;
  onClose: () => void;
  onAskAi: (prompt: string) => void;
}

export const ArticleModal: React.FC<ArticleModalProps> = ({ article, onClose, onAskAi }) => {
  if (!article) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={article.title}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 dark:bg-black/80 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl rounded-3xl border border-[#D5E1E3] dark:border-[#22222C] bg-white dark:bg-[#0D0D12] p-6 sm:p-9 shadow-2xl max-h-[88vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close article"
          className="absolute top-5 end-5 w-10 h-10 rounded-full border border-[#D5E1E3] dark:border-[#22222C] bg-[#F5F8F8] dark:bg-[#14141B] text-slate-600 dark:text-zinc-400 hover:text-[#0B1215] dark:hover:text-white flex items-center justify-center cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-2 font-mono text-xs text-slate-600 dark:text-zinc-400">
          <span className="text-[#007A70] dark:text-[#00E5D1]">{article.category}</span>
          <span>·</span>
          <span className="inline-flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {article.readTime}
          </span>
          <span>·</span>
          <span>{article.published}</span>
        </div>

        <h3 className="mt-3 font-heading text-2xl sm:text-3xl font-semibold text-[#0B1215] dark:text-white leading-snug">
          {article.title}
        </h3>
        <p className="mt-3 text-sm text-slate-600 dark:text-zinc-300 leading-relaxed border-b border-[#D5E1E3] dark:border-[#22222C] pb-5">
          {article.excerpt}
        </p>

        <div className="mt-6 space-y-6">
          {article.sections.map((sec) => (
            <div key={sec.heading}>
              <h4 className="font-sans text-base font-semibold text-[#0B1215] dark:text-white">
                {sec.heading}
              </h4>
              <p className="mt-2 text-sm text-slate-600 dark:text-zinc-300 leading-relaxed">
                {sec.body}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 pt-5 border-t border-[#D5E1E3] dark:border-[#22222C] flex flex-wrap items-center justify-between gap-4">
          <span className="text-xs text-slate-600 dark:text-zinc-400">
            Want to apply this blueprint to your own platform?
          </span>
          <MagneticButton
            size="sm"
            onClick={() => {
              onClose();
              onAskAi(`Tell me how to apply "${article.title}" to my business.`);
            }}
          >
            <span>Discuss With Oculon AI</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </MagneticButton>
        </div>
      </div>
    </div>
  );
};
