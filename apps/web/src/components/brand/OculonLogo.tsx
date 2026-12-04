import { useId } from "react";

/**
 * Oculon Studio logo.
 *
 * The mark is a geometric "O": an optical lens ring crossed by a tilted 3D
 * orbital ring, in glowing turquoise on a deep dark tile. The orbit passes
 * behind the lens at the top and in front of it at the bottom, which gives the
 * flat mark its depth. Everything is inline SVG, so it stays sharp at any size
 * and needs no image files.
 *
 * The same artwork as a file is /public/brand/oculon-mark.svg. The favicon
 * (src/app/icon.png), app icon (src/app/apple-icon.png) and
 * /public/brand/oculon-mark-512.png are PNG exports of that file — re-export
 * them if the mark ever changes.
 */

export const BRAND_NAME = "Oculon Studio";
export const BRAND_TAGLINE = "Vision in Motion. Intelligence at Work.";

type MarkProps = {
  /** Width and height in px. */
  size?: number;
  className?: string;
  /** Accessible name. Pass "" when the mark sits next to visible brand text. */
  title?: string;
  /** Leave out the dark tile (for use on an already-dark surface). */
  bare?: boolean;
};

/** The lens / orbital-ring "O" mark. */
export function OculonMark({ size = 40, className = "", title = BRAND_NAME, bare = false }: MarkProps) {
  const id = useId().replace(/:/g, "");
  const ring = `oc-ring-${id}`;
  const glow = `oc-glow-${id}`;
  const tile = `oc-tile-${id}`;
  const core = `oc-core-${id}`;
  // Orbit: ellipse rx 27, ry 8.5, tilted -28° around the centre.
  const orbit = "rotate(-28 32 32)";
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      className={`shrink-0 ${className}`}
      role={title ? "img" : undefined}
      aria-label={title || undefined}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      <defs>
        <linearGradient id={ring} x1="14" y1="12" x2="50" y2="52" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#B5FFF8" />
          <stop offset="0.45" stopColor="#00E5D1" />
          <stop offset="1" stopColor="#00A396" />
        </linearGradient>
        <radialGradient id={tile} cx="0.5" cy="0.42" r="0.75">
          <stop offset="0" stopColor="#0E2A2C" />
          <stop offset="0.55" stopColor="#071214" />
          <stop offset="1" stopColor="#030607" />
        </radialGradient>
        <radialGradient id={core} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#00E5D1" stopOpacity="0.32" />
          <stop offset="1" stopColor="#00E5D1" stopOpacity="0" />
        </radialGradient>
        <filter id={glow} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="1.8" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {!bare && (
        <rect x="0.5" y="0.5" width="63" height="63" rx="15" fill={`url(#${tile})`} stroke="#00E5D1" strokeOpacity="0.22" />
      )}

      {/* Lens glow */}
      <circle cx="32" cy="32" r="15" fill={`url(#${core})`} />

      {/* Orbit, back half (behind the lens) */}
      <ellipse cx="32" cy="32" rx="27" ry="8.5" transform={orbit} fill="none" stroke="#00E5D1" strokeOpacity="0.35" strokeWidth="1.4" />

      {/* The "O" — lens ring */}
      <circle cx="32" cy="32" r="17" fill="none" stroke={`url(#${ring})`} strokeWidth="6" filter={`url(#${glow})`} />

      {/* Orbit, front half (passes over the lens) */}
      <path
        d="M5 32 A27 8.5 0 0 0 59 32"
        transform={orbit}
        fill="none"
        stroke="#7DFFF4"
        strokeWidth="1.7"
        strokeLinecap="round"
        filter={`url(#${glow})`}
      />

      {/* Inner lens element + highlight */}
      <circle cx="32" cy="32" r="9.5" fill="none" stroke="#7DFFF4" strokeOpacity="0.45" strokeWidth="0.9" />
      <path d="M25.2 27.4 A8 8 0 0 1 30.6 24.1" fill="none" stroke="#FFFFFF" strokeOpacity="0.75" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="32" cy="32" r="2.4" fill="#7DFFF4" />
    </svg>
  );
}

/** "Oculon Studio" in type. `height` = cap size in px. */
export function OculonWordmark({ height = 18, className = "" }: { height?: number; className?: string }) {
  return (
    <span
      translate="no"
      aria-hidden="true"
      className={`inline-flex items-baseline gap-[0.28em] whitespace-nowrap leading-none ${className}`}
      style={{ fontSize: Math.round(height * 1.12), fontFamily: "var(--font-space-grotesk), var(--font-heading)" }}
      dir="ltr"
    >
      <span className="font-semibold tracking-[-0.02em] text-[#0B1215] dark:text-white">Oculon</span>
      <span className="font-normal tracking-[0.02em] text-[#007A70] dark:text-[#00E5D1]">Studio</span>
    </span>
  );
}

export function OculonLogo({
  size = "md",
  compact = false,
  stacked = false,
  tagline = false,
  className = "",
}: {
  size?: "sm" | "md" | "lg";
  compact?: boolean;
  stacked?: boolean;
  /** Show the tagline under the name (stacked layout only). */
  tagline?: boolean;
  className?: string;
}) {
  const mark = size === "sm" ? 26 : size === "lg" ? 40 : 32;
  const word = size === "sm" ? 14 : size === "lg" ? 21 : 17;
  if (stacked) {
    return (
      <span className={`inline-flex flex-col items-center gap-3 select-none ${className}`} role="img" aria-label={BRAND_NAME}>
        <OculonMark size={mark * 2.5} title="" />
        <OculonWordmark height={word * 1.4} />
        {tagline && <span className="text-xs tracking-[0.18em] uppercase text-slate-600 dark:text-slate-300">{BRAND_TAGLINE}</span>}
      </span>
    );
  }
  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`} role="img" aria-label={BRAND_NAME}>
      <OculonMark size={mark} title="" />
      {!compact && <OculonWordmark height={word} />}
    </span>
  );
}
