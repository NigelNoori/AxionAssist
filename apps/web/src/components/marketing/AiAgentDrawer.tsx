"use client";

import { currentLang } from "@/lib/i18n/config";

import React, { useEffect, useRef, useState } from "react";
import { ArrowUp, X, Sparkles, Calendar, AlertCircle } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { QUICK_AI_PROMPTS } from "@/data/siteData";
import Link from "next/link";
import { CHAT_SMS_NOTICE } from "@/lib/legal";

/** Looks like a phone number (10+ digits, ignoring spaces, dashes, brackets). */
const hasPhone = (t: string) => (t.match(/\d/g)?.length ?? 0) >= 10 && /[\d)(\s.+-]{10,}/.test(t);

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
}

interface AiAgentDrawerProps {
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
  queuedPrompt: string | null;
  onConsumeQueuedPrompt: () => void;
  onBookCall: (context?: string) => void;
}

const INITIAL_WELCOME: ChatMessage = {
  id: "welcome-msg",
  role: "assistant",
  content:
    "Hi! I'm the Oculon Studio assistant — a live example of the AI chat we set up for local businesses. Ask me about websites, AI phone answering, Google reviews or prices, or book a free call.",
};

export const AiAgentDrawer: React.FC<AiAgentDrawerProps> = ({
  isOpen,
  onOpen,
  onClose,
  queuedPrompt,
  onConsumeQueuedPrompt,
  onBookCall,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_WELCOME]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const scrollEndRef = useRef<HTMLDivElement>(null);

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isLoading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content: trimmed,
    };
    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput("");
    setErrorMsg(null);
    setIsLoading(true);

    try {
      const res = await fetch("/api/ai-agent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: nextHistory.map((m) => ({ role: m.role, content: m.content })),
          lang: currentLang(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Unable to reach Oculon AI right now.");
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-${Date.now()}`,
          role: "assistant",
          content: data.reply,
        },
      ]);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Connection interrupted.";
      setErrorMsg(msg);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen && queuedPrompt) {
      const promptToSend = queuedPrompt;
      onConsumeQueuedPrompt();
      void sendMessage(promptToSend);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, queuedPrompt]);

  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  return (
    <>
      {/* Floating Bottom-Right Interactive AI Chat Bubble */}
      {!isOpen && (
        <div className="fixed bottom-5 end-5 z-50 flex items-center gap-3">
          <button
            type="button"
            onClick={onOpen}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/95 dark:bg-[#111116]/95 border border-[#008A7E]/45 dark:border-[#00E5D1]/45 text-xs font-medium text-[#0B1215] dark:text-zinc-100 shadow-[0_8px_28px_rgba(11,18,21,0.14)] dark:shadow-[0_8px_30px_rgba(0,0,0,0.6)] hover:border-[#008A7E] dark:hover:border-[#00E5D1] transition-all duration-200 cursor-pointer whitespace-nowrap"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#007A70] dark:text-[#00E5D1]" />
            <span>Chat with Oculon AI</span>
          </button>

          <button
            type="button"
            onClick={onOpen}
            aria-label="Open Oculon AI live assistant"
            className="group relative w-14 h-14 rounded-full bg-white dark:bg-[#111116] border-2 border-[#00E5D1] shadow-[0_6px_26px_rgba(0,196,178,0.36)] dark:shadow-[0_0_28px_rgba(0,229,209,0.42)] hover:shadow-[0_0_38px_rgba(0,229,209,0.65)] hover:scale-105 transition-all duration-200 flex items-center justify-center cursor-pointer"
          >
            <BrandLogo compact size="sm" />
          </button>
        </div>
      )}

      {/* Sleek Slide-Over Live AI Assistant Drawer */}
      {isOpen && (
        <div
          role="dialog"
          aria-label="Oculon AI Live Concierge"
          className="fixed bottom-4 end-4 z-50 w-[calc(100vw-2rem)] sm:w-[420px] h-[min(620px,82vh)] rounded-2xl border border-[#008A7E]/45 dark:border-[#00E5D1]/45 bg-white/95 dark:bg-[#0C0C11]/95 backdrop-blur-2xl shadow-[0_24px_70px_rgba(11,18,21,0.22)] dark:shadow-[0_24px_80px_rgba(0,0,0,0.85)] flex flex-col overflow-hidden"
        >
          {/* Drawer Header */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-[#D5E1E3] dark:border-[#22222C] bg-[#F5F8F8] dark:bg-[#111116]">
            <div className="flex items-center gap-3">
              <BrandLogo compact size="sm" />
              <div>
                <div className="text-sm font-semibold text-[#0B1215] dark:text-white">
                  Oculon AI Agent
                </div>
                <div className="font-mono text-[11px] text-[#007A70] dark:text-[#00E5D1]">
                  Ask us anything · Calgary
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close AI assistant"
              className="w-9 h-9 rounded-full border border-[#D5E1E3] dark:border-[#22222C] bg-white dark:bg-[#070709] text-slate-600 dark:text-zinc-400 hover:text-[#0B1215] dark:hover:text-white hover:border-[#008A7E]/50 dark:hover:border-[#00E5D1]/50 flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages Stream */}
          <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[86%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                    msg.role === "user"
                      ? "bg-[#00E5D1] text-[#070709] font-medium rounded-ee-sm"
                      : "bg-[#F0F5F6] dark:bg-[#16161F] text-[#0B1215] dark:text-zinc-200 border border-[#D5E1E3] dark:border-[#22222C] rounded-es-sm"
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex justify-start">
                <div className="rounded-2xl rounded-es-sm bg-[#F0F5F6] dark:bg-[#16161F] border border-[#D5E1E3] dark:border-[#22222C] px-4 py-3 font-mono text-xs text-slate-600 dark:text-zinc-400">
                  Synthesizing scope &amp; architecture...
                </div>
              </div>
            )}

            {errorMsg && (
              <div className="rounded-xl border border-amber-500/40 bg-amber-50 dark:bg-amber-500/10 p-3 text-xs text-amber-800 dark:text-amber-200 flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 text-amber-600 dark:text-[#00E5D1] shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}

            <div ref={scrollEndRef} />
          </div>

          {/* Quick Prompt Starters + Discovery Handoff */}
          <div className="px-4 py-2.5 border-t border-[#D5E1E3] dark:border-[#22222C] bg-[#F5F8F8] dark:bg-[#0E0E14] space-y-2">
            <div className="flex flex-wrap gap-1.5">
              {QUICK_AI_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  disabled={isLoading}
                  onClick={() => void sendMessage(prompt)}
                  className="px-2.5 py-1.5 rounded-lg border border-[#D5E1E3] dark:border-[#22222C] bg-white dark:bg-[#15151E] hover:border-[#008A7E] dark:hover:border-[#00E5D1]/60 text-[11px] text-slate-700 dark:text-zinc-300 hover:text-[#0B1215] dark:hover:text-white transition-colors cursor-pointer disabled:opacity-50"
                >
                  {prompt}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => {
                onClose();
                onBookCall("Not sure yet");
              }}
              className="w-full py-1.5 text-[11px] font-mono text-[#007A70] dark:text-[#00E5D1] hover:text-[#006B62] dark:hover:text-[#5CFFF0] inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Prefer a person? Get a free quote →</span>
            </button>
          </div>

          {/* SMS notice when a phone number is shared (Toll-Free Verification / CASL) */}
          {(hasPhone(input) || messages.some((m) => m.role === "user" && hasPhone(m.content))) && (
            <p role="note" className="px-3.5 py-2 border-t border-[#D5E1E3] dark:border-[#22222C] bg-amber-50 dark:bg-amber-400/10 text-[11px] leading-snug text-slate-700 dark:text-zinc-300">
              {CHAT_SMS_NOTICE}{" "}
              <Link href="/terms#sms" target="_blank" className="underline">SMS Terms</Link> ·{" "}
              <Link href="/privacy" target="_blank" className="underline">Privacy</Link>
            </p>
          )}

          {/* Message Input */}
          <form
            onSubmit={handleSubmit}
            className="p-3.5 border-t border-[#D5E1E3] dark:border-[#22222C] bg-white dark:bg-[#111116] flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about websites, AI phone answering, prices…"
              className="flex-1 bg-[#F5F8F8] dark:bg-[#070709] border border-[#D5E1E3] dark:border-[#22222C] focus:border-[#008A7E] dark:focus:border-[#00E5D1] rounded-xl px-3.5 py-2.5 text-sm text-[#0B1215] dark:text-white placeholder:text-slate-600 dark:placeholder:text-zinc-500 outline-none"
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              aria-label="Send message"
              className="w-10 h-10 rounded-xl bg-[#00E5D1] text-[#070709] hover:bg-[#26F7E5] disabled:opacity-40 flex items-center justify-center shrink-0 transition-colors cursor-pointer"
            >
              <ArrowUp className="w-4 h-4 stroke-[2.5]" />
            </button>
          </form>
        </div>
      )}
    </>
  );
};
