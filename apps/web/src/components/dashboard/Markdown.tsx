"use client";

import { useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Check, Copy } from "lucide-react";

function CodeBlock({ children, lang }: { children: string; lang?: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="my-3 rounded-xl border border-[#22222C] bg-[#08080B] overflow-hidden">
      <div className="flex items-center justify-between px-3 py-1.5 border-b border-[#22222C] text-[11px] font-mono text-zinc-500">
        <span>{lang ?? "code"}</span>
        <button
          onClick={() => {
            navigator.clipboard.writeText(children);
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
          }}
          className="inline-flex items-center gap-1 hover:text-[#00E5D1] cursor-pointer"
        >
          {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />} {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre className="p-3.5 overflow-x-auto text-[13px] leading-relaxed font-mono text-[#D8FFFB]"><code>{children}</code></pre>
    </div>
  );
}

export function Markdown({ children }: { children: string }) {
  return (
    <div className="text-[15px] leading-relaxed [&_p]:my-2 [&_ul]:list-disc [&_ul]:ps-5 [&_ol]:list-decimal [&_ol]:ps-5 [&_li]:my-1 [&_h1]:font-heading [&_h2]:font-heading [&_h3]:font-heading [&_h1]:text-xl [&_h2]:text-lg [&_h3]:font-semibold [&_h2]:font-semibold [&_h1]:font-semibold [&_a]:text-[#008A7E] dark:[&_a]:text-[#00E5D1] [&_a]:underline [&_table]:w-full [&_table]:text-sm [&_th]:text-start [&_th]:border-b [&_td]:border-b [&_th]:py-1.5 [&_td]:py-1.5 [&_th]:border-[#D5E1E3] dark:[&_th]:border-[#22222C] [&_td]:border-[#D5E1E3] dark:[&_td]:border-[#22222C] [&_blockquote]:border-s-2 [&_blockquote]:border-[#00E5D1] [&_blockquote]:ps-3">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          code({ className, children }) {
            const text = String(children).replace(/\n$/, "");
            const lang = /language-(\w+)/.exec(className ?? "")?.[1];
            if (!lang && !text.includes("\n")) {
              return <code className="font-mono text-[0.88em] px-1.5 py-0.5 rounded-md bg-slate-100 dark:bg-[#16161D]">{text}</code>;
            }
            return <CodeBlock lang={lang}>{text}</CodeBlock>;
          },
          pre: ({ children }) => <>{children}</>,
        }}
      >
        {children}
      </ReactMarkdown>
    </div>
  );
}
