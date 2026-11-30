"use client";

import { useEffect, useRef, useState } from "react";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { ArrowUp, Bot, MessageSquarePlus, Paperclip, Pin, Square, User } from "lucide-react";
import { AxionMark } from "@/components/brand/AxionLogo";
import { Markdown } from "./Markdown";

type ModelOption = { id: string; label: string; provider: string; description: string; available: boolean };
type Conv = { id: string; title: string; model: string; updated: string; pinned?: boolean };

const STARTERS = [
  "Write a hero section headline for a 3D architecture studio",
  "Plan an AI agent that qualifies leads from my website",
  "Draft 5 LinkedIn posts announcing our new AI service",
  "Write a Next.js API route that sends an email with Resend",
];

export function ChatWorkspace({ conversations }: { conversations: Conv[] }) {
  const [models, setModels] = useState<ModelOption[]>([]);
  const [model, setModel] = useState<string>("");
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLTextAreaElement>(null);

  const { messages, sendMessage, status, stop, error, setMessages } = useChat({
    transport: new DefaultChatTransport({ api: "/api/chat" }),
  });

  useEffect(() => {
    fetch("/api/models")
      .then((r) => r.json())
      .then((list: ModelOption[]) => {
        setModels(list);
        setModel((list.find((m) => m.available) ?? list[0])?.id ?? "");
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, status]);

  const busy = status === "submitted" || status === "streaming";

  function submit(text?: string) {
    const value = (text ?? input).trim();
    if (!value || busy) return;
    sendMessage({ text: value }, { body: { model } });
    setInput("");
    textRef.current?.focus();
  }

  return (
    <div className="grid lg:grid-cols-[260px_1fr] gap-6 h-[calc(100vh-10rem)] min-h-[560px]">
      {/* Conversation list */}
      <aside className="hidden lg:flex flex-col rounded-2xl border border-[#D5E1E3] dark:border-[#22222C] bg-white dark:bg-[#0D0D12] overflow-hidden">
        <div className="p-3 border-b border-[#D5E1E3] dark:border-[#22222C]">
          <button onClick={() => setMessages([])} className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-[#00E5D1] text-[#070709] text-sm font-semibold cursor-pointer">
            <MessageSquarePlus className="w-4 h-4" /> New chat
          </button>
        </div>
        <ul className="flex-1 overflow-y-auto p-2 space-y-0.5">
          {conversations.map((c) => (
            <li key={c.id}>
              <button className="w-full text-left px-3 py-2.5 rounded-lg hover:bg-slate-100 dark:hover:bg-[#16161D] cursor-pointer">
                <div className="flex items-center gap-1.5 text-sm font-medium truncate">
                  {c.pinned && <Pin className="w-3 h-3 text-[#008A7E] dark:text-[#00E5D1] shrink-0" />}
                  <span className="truncate">{c.title}</span>
                </div>
                <div className="text-[11px] text-slate-500 dark:text-zinc-500 font-mono">{c.updated}</div>
              </button>
            </li>
          ))}
        </ul>
      </aside>

      {/* Thread */}
      <section className="flex flex-col rounded-2xl border border-[#D5E1E3] dark:border-[#22222C] bg-white dark:bg-[#0D0D12] overflow-hidden">
        <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-[#D5E1E3] dark:border-[#22222C]">
          <label className="flex items-center gap-2 text-sm">
            <span className="text-slate-500 dark:text-zinc-400">Model</span>
            <select
              value={model}
              onChange={(e) => setModel(e.target.value)}
              className="rounded-lg border border-[#D5E1E3] dark:border-[#22222C] bg-white dark:bg-[#111116] px-2.5 py-1.5 text-sm outline-none focus:border-[#00E5D1]"
            >
              {models.map((m) => (
                <option key={m.id} value={m.id} disabled={!m.available}>
                  {m.label}
                  {!m.available ? " (add API key)" : ""}
                </option>
              ))}
            </select>
          </label>
          <span className="hidden sm:inline font-mono text-[11px] text-slate-500 dark:text-zinc-500">{models.find((m) => m.id === model)?.description}</span>
        </div>

        <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 sm:px-8 py-6 space-y-6" aria-live="polite">
          {messages.length === 0 && (
            <div className="h-full flex flex-col items-center justify-center text-center">
              <AxionMark size={42} />
              <h2 className="mt-5 font-heading text-2xl font-semibold">What are we building today?</h2>
              <p className="mt-1.5 text-sm text-slate-500 dark:text-zinc-400">Ask Claude, Gemini or GPT — switch models any time.</p>
              <div className="mt-7 grid sm:grid-cols-2 gap-2.5 max-w-2xl w-full">
                {STARTERS.map((s) => (
                  <button key={s} onClick={() => submit(s)} className="text-left px-4 py-3 rounded-xl border border-[#D5E1E3] dark:border-[#22222C] text-sm hover:border-[#00E5D1] transition-colors cursor-pointer">
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}
          {messages.map((m) => (
            <div key={m.id} className="flex gap-3.5 max-w-3xl mx-auto">
              <div className={`w-8 h-8 rounded-lg shrink-0 flex items-center justify-center ${m.role === "user" ? "bg-slate-200 dark:bg-[#1A1A22]" : "bg-[#00E5D1]/12 border border-[#00E5D1]/30"}`}>
                {m.role === "user" ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4 text-[#008A7E] dark:text-[#00E5D1]" />}
              </div>
              <div className="min-w-0 flex-1 pt-1">
                {m.parts.map((part, i) =>
                  part.type === "text" ? (
                    m.role === "user" ? (
                      <p key={i} className="text-[15px] whitespace-pre-wrap">{part.text}</p>
                    ) : (
                      <Markdown key={i}>{part.text}</Markdown>
                    )
                  ) : null,
                )}
              </div>
            </div>
          ))}
          {status === "submitted" && (
            <div className="max-w-3xl mx-auto flex gap-1.5 pl-12">
              {[0, 1, 2].map((i) => (
                <span key={i} className="w-2 h-2 rounded-full bg-[#00E5D1] animate-bounce" style={{ animationDelay: `${i * 120}ms` }} />
              ))}
            </div>
          )}
          {error && (
            <div role="alert" className="max-w-3xl mx-auto rounded-xl border border-amber-400/40 bg-amber-400/10 px-4 py-3 text-sm text-amber-800 dark:text-amber-200">
              {(() => {
                try {
                  return JSON.parse(error.message).error;
                } catch {
                  return error.message || "Something went wrong.";
                }
              })()}
            </div>
          )}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            submit();
          }}
          className="p-3 sm:p-4 border-t border-[#D5E1E3] dark:border-[#22222C]"
        >
          <div className="max-w-3xl mx-auto flex items-end gap-2 rounded-2xl border border-[#D5E1E3] dark:border-[#22222C] bg-[#F7FAFA] dark:bg-[#0A0A0E] p-2 focus-within:border-[#00E5D1]">
            <button type="button" aria-label="Attach file" title="Attach files (coming soon)" className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-500 hover:text-[#008A7E] dark:hover:text-[#00E5D1] cursor-pointer">
              <Paperclip className="w-4 h-4" />
            </button>
            <label htmlFor="chat-input" className="sr-only">Message</label>
            <textarea
              id="chat-input"
              ref={textRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  submit();
                }
              }}
              rows={1}
              placeholder="Message Axion…  (Shift+Enter for a new line)"
              className="flex-1 resize-none bg-transparent outline-none text-[15px] py-2 max-h-48"
            />
            {busy ? (
              <button type="button" onClick={() => stop()} aria-label="Stop" className="w-9 h-9 rounded-lg bg-slate-200 dark:bg-[#22222C] flex items-center justify-center cursor-pointer">
                <Square className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button type="submit" aria-label="Send" disabled={!input.trim()} className="w-9 h-9 rounded-lg bg-[#00E5D1] text-[#070709] flex items-center justify-center disabled:opacity-40 cursor-pointer">
                <ArrowUp className="w-4 h-4" />
              </button>
            )}
          </div>
          <p className="mt-2 text-center text-[11px] text-slate-500 dark:text-zinc-500">AI can make mistakes. Check important info.</p>
        </form>
      </section>
    </div>
  );
}
