"use client";

import { useState } from "react";
import { Check } from "lucide-react";

export function ApproveButton() {
  const [done, setDone] = useState(false);
  return (
    <button onClick={() => setDone(true)} disabled={done} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#00E5D1] text-[#070709] text-xs font-semibold cursor-pointer disabled:opacity-70">
      <Check className="w-3.5 h-3.5" /> {done ? "Approved — we'll launch it" : "Approve & launch"}
    </button>
  );
}
