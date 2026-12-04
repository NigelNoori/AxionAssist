/**
 * Oculon Studio logo.
 *
 * Vector version of the official logo: a camera iris inside an "eye" lens,
 * crossed by orbit paths and framed by a ring with crosshair ticks, in cyan
 * and slate. The background is transparent, so it sits on any surface; the
 * navy tile from the original artwork is opt-in (`tile`) for app icons.
 *
 * Two levels of detail:
 *  - "full"   — the complete artwork, used at 64 px and up.
 *  - "simple" — outer ring, eye, iris ring and centre only. Fine lines
 *               blur together below ~64 px, so headers, favicons and other
 *               small spots use this one.
 * `detail="auto"` (the default) picks by size.
 *
 * The same artwork as files: /public/brand/oculon-mark.svg (full),
 * /public/brand/oculon-mark-simple.svg, and the original artwork
 * /public/brand/oculon-logo-original.webp. The favicon (src/app/icon.png),
 * app icon (src/app/apple-icon.png) and /public/brand/oculon-mark-512.png are
 * PNG exports — re-export them if the logo changes.
 */

export const BRAND_NAME = "Oculon Studio";
export const BRAND_TAGLINE = "Vision in Motion. Intelligence at Work.";

const BG = "#131B22";
const CYAN = "#18BFD5";
const PETAL = "#3BB6CB";
const SLATE = "#74A6BA";
const TICK = "#82A9B8";
const MIST = "#84BFD2";

const TILE = <rect x="-240" y="-240" width="480" height="480" rx="108" fill={BG} stroke={CYAN} strokeOpacity="0.18" strokeWidth="3" />;
const LOBE = "M0 -112C-108 -206 -206 -108 -113 0";

function FullArt({ tile }: { tile: boolean }) {
  return (
    <>
      {tile && TILE}
      <g stroke={TICK} strokeWidth="2.2" strokeLinecap="round">
        <path d="M0 -222V-168M0 168V222M-222 0H-168M168 0H222" />
      </g>
      <g fill="none" stroke={PETAL} strokeWidth="2.2">
        {[0, 90, 180, 270].map((a) => (
          <path key={a} d={LOBE} transform={`rotate(${a})`} />
        ))}
        <ellipse rx="103" ry="193" stroke={SLATE} />
      </g>
      <path d="M-194 0A235.5 235.5 0 0 1 194 0A235.5 235.5 0 0 1 -194 0Z" fill="none" stroke={CYAN} strokeWidth="2.4" />
      <circle r="194" fill="none" stroke={CYAN} strokeWidth="4.4" />
      <path
        d="M55.1 14.8Q77.0 -29.9 76.6 -65.8M14.8 55.1Q64.4 51.8 95.3 33.5M-40.3 40.3Q-12.7 81.6 18.7 99.3M-55.1 -14.8Q-77.0 29.9 -76.6 65.8M-14.8 -55.1Q-64.4 -51.8 -95.3 -33.5M40.3 -40.3Q12.7 -81.6 -18.7 -99.3"
        fill="none"
        stroke={CYAN}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle r="101" fill="none" stroke={CYAN} strokeWidth="6.5" />
      <circle r="57" fill="none" stroke={MIST} strokeWidth="5" />
      <circle r="12.5" fill={CYAN} />
      <g fill={SLATE}>
        <circle cy="-112" r="5.5" />
        <circle cy="112" r="5.5" />
        <circle cx="-113" r="5.5" />
        <circle cx="113" r="5.5" />
      </g>
    </>
  );
}

function SimpleArt({ tile }: { tile: boolean }) {
  return (
    <>
      {tile && TILE}
      <path d="M-188 0A235.5 235.5 0 0 1 188 0A235.5 235.5 0 0 1 -188 0Z" fill="none" stroke={SLATE} strokeWidth="12" />
      <circle r="188" fill="none" stroke={CYAN} strokeWidth="20" />
      <circle r="104" fill="none" stroke={CYAN} strokeWidth="22" />
      <circle r="50" fill="none" stroke={MIST} strokeWidth="16" />
      <circle r="20" fill={CYAN} />
    </>
  );
}

type MarkProps = {
  /** Width and height in px. */
  size?: number;
  className?: string;
  /** Accessible name. Pass "" when the mark sits next to visible brand text. */
  title?: string;
  /** Put the mark on the navy tile from the original artwork (app icons). Off by default: transparent. */
  tile?: boolean;
  detail?: "auto" | "full" | "simple";
};

/** The Oculon logo mark. */
export function OculonMark({ size = 40, className = "", title = BRAND_NAME, tile = false, detail = "auto" }: MarkProps) {
  const full = detail === "full" || (detail === "auto" && size >= 64);
  return (
    <svg
      width={size}
      height={size}
      viewBox="-240 -240 480 480"
      className={`shrink-0 ${className}`}
      role={title ? "img" : undefined}
      aria-label={title || undefined}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      {full ? <FullArt tile={tile} /> : <SimpleArt tile={tile} />}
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
      <span className="font-semibold tracking-[-0.02em] text-[#131B22] dark:text-white">Oculon</span>
      <span className="font-normal tracking-[0.02em] text-[#0E7C8C] dark:text-[#18BFD5]">Studio</span>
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
