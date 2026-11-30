"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";

/** Buttons that call the Stripe checkout/portal routes and redirect. */
export function BillingButton({
  body,
  endpoint = "/api/stripe/checkout",
  children,
  primary = false,
}: {
  body?: Record<string, string>;
  endpoint?: string;
  children: React.ReactNode;
  primary?: boolean;
}) {
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  return (
    <span className="inline-flex flex-col gap-1">
      <button
        disabled={busy}
        onClick={async () => {
          setBusy(true);
          setMsg(null);
          const res = await fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body ?? {}) });
          const data = await res.json().catch(() => ({}));
          if (data.url) window.location.href = data.url;
          else setMsg(data.error ?? "Something went wrong.");
          setBusy(false);
        }}
        className={`inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-sm cursor-pointer disabled:opacity-60 ${
          primary ? "bg-[#00E5D1] text-[#070709] font-semibold" : "border border-[#D5E1E3] dark:border-[#22222C] hover:border-[#00E5D1] font-medium"
        }`}
      >
        {busy && <Loader2 className="w-4 h-4 animate-spin" />} {children}
      </button>
      {msg && <span className="text-xs text-amber-600 dark:text-amber-400">{msg}</span>}
    </span>
  );
}
