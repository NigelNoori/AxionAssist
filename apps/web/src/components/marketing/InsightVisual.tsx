"use client";

import React from "react";

interface InsightVisualProps {
  type: "spatial" | "agents" | "performance";
}

export const InsightVisual: React.FC<InsightVisualProps> = ({ type }) => {
  return (
    <div className="relative w-full aspect-[4/3] overflow-hidden bg-[#ECF3F4] dark:bg-[#09090D] border-b border-[#D5E1E3] dark:border-[#22222C] flex items-center justify-center transition-colors">
      {/* Subtle architectural backdrop glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            type === "spatial"
              ? "radial-gradient(circle at 65% 35%, rgba(0,229,209,0.22), transparent 62%)"
              : type === "agents"
                ? "radial-gradient(circle at 38% 55%, rgba(0,229,209,0.20), transparent 64%)"
                : "radial-gradient(circle at 52% 45%, rgba(0,229,209,0.22), transparent 62%)",
        }}
      />

      {type === "spatial" && (
        <svg viewBox="0 0 360 270" className="relative z-10 w-full h-full" fill="none">
          <defs>
            <linearGradient id="sp-grad" x1="60" y1="40" x2="300" y2="230" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#00C4B4" />
              <stop offset="100%" stopColor="#00E5D1" stopOpacity="0.25" />
            </linearGradient>
          </defs>
          {/* Isometric stacked glass parallax planes */}
          <polygon
            points="180,44 292,102 180,160 68,102"
            className="fill-white/90 dark:fill-[#14141D]/85"
            stroke="#00B8A8"
            strokeWidth="1.6"
          />
          <polygon
            points="180,84 292,142 180,200 68,142"
            className="fill-white/75 dark:fill-[#111118]/75"
            stroke="#00B8A8"
            strokeOpacity="0.55"
            strokeWidth="1.2"
          />
          <polygon
            points="180,124 292,182 180,240 68,182"
            className="fill-slate-200/60 dark:fill-[#0D0D13]/65 stroke-slate-400/50 dark:stroke-[#323244]"
            strokeWidth="1"
          />
          {/* Vertical depth struts */}
          <line x1="180" y1="44" x2="180" y2="240" stroke="url(#sp-grad)" strokeDasharray="3 4" />
          <line x1="292" y1="102" x2="292" y2="182" stroke="#00B8A8" strokeOpacity="0.4" />
          <line x1="68" y1="102" x2="68" y2="182" stroke="#00B8A8" strokeOpacity="0.4" />
          <circle cx="180" cy="102" r="5" fill="#00C4B4" />
          <circle cx="180" cy="102" r="14" stroke="#00C4B4" strokeOpacity="0.4" />
        </svg>
      )}

      {type === "agents" && (
        <svg viewBox="0 0 360 270" className="relative z-10 w-full h-full" fill="none">
          {/* Concentric autonomous neural routing graph */}
          <circle
            cx="180"
            cy="135"
            r="88"
            className="stroke-slate-300 dark:stroke-[#262634]"
            strokeWidth="1"
            strokeDasharray="4 6"
          />
          <circle cx="180" cy="135" r="56" stroke="#00B8A8" strokeOpacity="0.48" strokeWidth="1.2" />
          <polygon
            points="180,96 214,116 214,154 180,174 146,154 146,116"
            className="fill-white dark:fill-[#15151E]"
            stroke="#00B8A8"
            strokeWidth="1.6"
          />
          <line x1="180" y1="47" x2="180" y2="96" stroke="#00B8A8" strokeOpacity="0.6" />
          <line x1="256" y1="91" x2="214" y2="116" stroke="#00B8A8" strokeOpacity="0.6" />
          <line x1="256" y1="179" x2="214" y2="154" stroke="#00B8A8" strokeOpacity="0.45" />
          <line x1="104" y1="91" x2="146" y2="116" stroke="#00B8A8" strokeOpacity="0.45" />
          <line x1="104" y1="179" x2="146" y2="154" stroke="#00B8A8" strokeOpacity="0.6" />
          <line x1="180" y1="223" x2="180" y2="174" stroke="#00B8A8" strokeOpacity="0.45" />

          {[
            [180, 47],
            [256, 91],
            [256, 179],
            [104, 91],
            [104, 179],
            [180, 223],
          ].map(([cx, cy], idx) => (
            <g key={idx}>
              <circle
                cx={cx}
                cy={cy}
                r="5"
                className="fill-white dark:fill-[#111116]"
                stroke="#00B8A8"
                strokeWidth="1.5"
              />
              <circle cx={cx} cy={cy} r="2" fill="#00C4B4" />
            </g>
          ))}
          <text
            x="180"
            y="141"
            textAnchor="middle"
            className="fill-[#0B1215] dark:fill-[#F4F4F6]"
            fontSize="16"
            fontFamily="JetBrains Mono, monospace"
            fontWeight="600"
          >
            AI
          </text>
        </svg>
      )}

      {type === "performance" && (
        <svg viewBox="0 0 360 270" className="relative z-10 w-full h-full" fill="none">
          {/* Precision 99+ speed gauge & GPU frame waveform */}
          <path
            d="M72 195 A 108 108 0 1 1 288 195"
            className="stroke-slate-300 dark:stroke-[#242432]"
            strokeWidth="10"
            strokeLinecap="round"
          />
          <path
            d="M72 195 A 108 108 0 1 1 278 158"
            stroke="#00C4B4"
            strokeWidth="10"
            strokeLinecap="round"
          />
          <text
            x="180"
            y="146"
            textAnchor="middle"
            className="fill-[#0B1215] dark:fill-white"
            fontSize="44"
            fontFamily="JetBrains Mono, monospace"
            fontWeight="600"
          >
            99
          </text>
          <text
            x="180"
            y="174"
            textAnchor="middle"
            className="fill-[#008A7E] dark:fill-[#00E5D1]"
            fontSize="11"
            fontFamily="JetBrains Mono, monospace"
            letterSpacing="2"
          >
            CORE WEB VITALS
          </text>
          <path
            d="M84 218 L122 218 L138 202 L156 226 L178 196 L198 220 L220 208 L276 208"
            stroke="#00B8A8"
            strokeOpacity="0.7"
            strokeWidth="1.5"
          />
        </svg>
      )}
    </div>
  );
};
