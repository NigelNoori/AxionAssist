import { useId } from "react";

/**
 * Axion Assist brand mark — two interlocking arches (ink + turquoise)
 * recreated as SVG from the official logo so it stays crisp at any size
 * and adapts to light/dark mode (the ink arch uses currentColor).
 */
export function AxionMark({
  size = 40,
  className = "",
  title = "Axion Assist",
}: {
  size?: number;
  className?: string;
  title?: string;
}) {
  const uid = useId().replace(/:/g, "");
  const left = "M22 84 L56 36 Q66 21 76 36 L114 90";
  const right = "M100 90 L140 36 Q150 21 160 36 L194 84";
  return (
    <svg
      width={size * (216 / 104)}
      height={size}
      viewBox="0 0 216 104"
      fill="none"
      role="img"
      aria-label={title}
      className={`shrink-0 text-[#0B1215] dark:text-white ${className}`}
    >
      <defs>
        <linearGradient id={`teal-${uid}`} x1="100" y1="20" x2="200" y2="90" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#5CFFF0" />
          <stop offset="55%" stopColor="#00E5D1" />
          <stop offset="100%" stopColor="#00B8A8" />
        </linearGradient>
        <mask id={`overlap-${uid}`} maskUnits="userSpaceOnUse">
          <path d={right} stroke="white" strokeWidth="26" strokeLinecap="round" strokeLinejoin="round" />
        </mask>
      </defs>
      {/* Ink arch */}
      <path d={left} stroke="currentColor" strokeWidth="26" strokeLinecap="round" strokeLinejoin="round" />
      {/* Turquoise arch */}
      <path d={right} stroke={`url(#teal-${uid})`} strokeWidth="26" strokeLinecap="round" strokeLinejoin="round" />
      {/* Deep-teal fold where the arches cross */}
      <path
        d={left}
        stroke="#05504A"
        strokeOpacity="0.9"
        strokeWidth="26"
        strokeLinecap="round"
        strokeLinejoin="round"
        mask={`url(#overlap-${uid})`}
      />
    </svg>
  );
}

/** "axion" in ink, "assist" in turquoise — the x carries a turquoise stroke like the logo. */
export function AxionWordmark({ className = "" }: { className?: string }) {
  return (
    <span
      className={`font-heading font-medium lowercase tracking-[-0.01em] leading-none whitespace-nowrap ${className}`}
    >
      <span className="text-[#0B1215] dark:text-white">a</span>
      <span
        className="bg-clip-text text-transparent [--x-ink:#0B1215] dark:[--x-ink:#ffffff]"
        style={{ backgroundImage: "linear-gradient(135deg, var(--x-ink) 0 50%, #00E5D1 50% 100%)" }}
      >
        x
      </span>
      <span className="text-[#0B1215] dark:text-white">ion</span>
      <span className="text-[#00A898] dark:text-[#00E5D1]">assist</span>
    </span>
  );
}

export function AxionLogo({
  size = "md",
  compact = false,
  stacked = false,
  className = "",
}: {
  size?: "sm" | "md" | "lg";
  compact?: boolean;
  stacked?: boolean;
  className?: string;
}) {
  const mark = size === "sm" ? 22 : size === "lg" ? 34 : 26;
  const text = size === "sm" ? "text-[17px]" : size === "lg" ? "text-[26px]" : "text-[20px]";
  return (
    <span
      className={`inline-flex select-none ${stacked ? "flex-col items-center gap-2" : "items-center gap-2.5"} ${className}`}
    >
      <AxionMark size={mark} />
      {!compact && <AxionWordmark className={text} />}
    </span>
  );
}
