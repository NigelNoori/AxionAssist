/* eslint-disable @next/next/no-img-element */
/**
 * Axion Assist logo — the official artwork (cut out of the original logo file),
 * with a light-mode version (ink arch) and a dark-mode version (white arch).
 * Files live in /public/brand. Swap them there if the logo ever changes.
 */

const MARK_RATIO = 414 / 177; // width / height of the mark artwork
const WORD_RATIO = 492 / 72; // width / height of the wordmark artwork

const RATIO: Record<string, number> = { "axion-mark": 414 / 177, "axion-wordmark": 492 / 72, "axion-logo": 615 / 352 };

function ThemedImg({ name, height, alt, className = "" }: { name: string; height: number; alt: string; className?: string }) {
  const width = Math.round(height * (RATIO[name] ?? 1));
  return (
    <>
      <img src={`/brand/${name}-light.png`} alt={alt} width={width} height={height} style={{ height, width }} className={`w-auto block dark:hidden ${className}`} draggable={false} />
      <img src={`/brand/${name}-dark.png`} alt={alt} width={width} height={height} style={{ height, width }} className={`w-auto hidden dark:block ${className}`} draggable={false} />
    </>
  );
}

/** The two-arch mark on its own. `size` = height in px. */
export function AxionMark({ size = 40, className = "", title = "Axion Assist" }: { size?: number; className?: string; title?: string }) {
  return (
    <span className={`inline-flex shrink-0 ${className}`} style={{ width: Math.round(size * MARK_RATIO) }} role="img" aria-label={title}>
      <ThemedImg name="axion-mark" height={size} alt="" />
    </span>
  );
}

/** "axionassist" wordmark. `height` in px. */
export function AxionWordmark({ height = 18, className = "" }: { height?: number; className?: string }) {
  return (
    <span className={`inline-flex shrink-0 ${className}`} style={{ width: Math.round(height * WORD_RATIO) }} aria-hidden="true">
      <ThemedImg name="axion-wordmark" height={height} alt="" />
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
  const mark = size === "sm" ? 20 : size === "lg" ? 32 : 24;
  const word = size === "sm" ? 13 : size === "lg" ? 21 : 16;
  if (stacked) {
    return (
      <span className={`inline-flex select-none ${className}`} role="img" aria-label="Axion Assist">
        <ThemedImg name="axion-logo" height={mark * 4} alt="" />
      </span>
    );
  }
  return (
    <span className={`inline-flex items-center gap-2 select-none ${className}`} role="img" aria-label="Axion Assist">
      <AxionMark size={mark} title="" />
      {!compact && <AxionWordmark height={word} />}
    </span>
  );
}
