import React from "react";

interface BrandLogoProps {
  compact?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  compact = false,
  size = "md",
  className = "",
}) => {
  const iconDim = size === "sm" ? 34 : size === "lg" ? 48 : 40;
  const uid = React.useId().replace(/:/g, "");

  return (
    <div className={`inline-flex items-center gap-3 select-none shrink-0 ${className}`}>
      {/* Faceted Hexagonal Crystalline "AA" Monogram */}
      <div className="relative shrink-0" style={{ width: iconDim, height: iconDim }}>
        <svg
          width={iconDim}
          height={iconDim}
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="overflow-visible"
        >
          <defs>
            <linearGradient id={`obsidian-${uid}`} x1="6" y1="4" x2="58" y2="60" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#262633" />
              <stop offset="48%" stopColor="#121218" />
              <stop offset="100%" stopColor="#09090D" />
            </linearGradient>
            <linearGradient id={`metal-${uid}`} x1="14" y1="14" x2="50" y2="52" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F5F5F8" />
              <stop offset="45%" stopColor="#B8B8C8" />
              <stop offset="100%" stopColor="#5C5C70" />
            </linearGradient>
            <linearGradient id={`neonEdge-${uid}`} x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#5CFFF0" />
              <stop offset="50%" stopColor="#00E5D1" />
              <stop offset="100%" stopColor="#009E90" />
            </linearGradient>
            <filter id={`glow-${uid}`} x="-25%" y="-25%" width="150%" height="150%">
              <feGaussianBlur stdDeviation="2.2" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Outer faceted hexagon metallic body */}
          <polygon
            points="32,3 57,17.5 57,46.5 32,61 7,46.5 7,17.5"
            fill={`url(#obsidian-${uid})`}
            stroke={`url(#neonEdge-${uid})`}
            strokeWidth="1.8"
          />

          {/* Subtle crystalline internal facet planes */}
          <polygon
            points="32,3 57,17.5 32,32 7,17.5"
            fill="#FFFFFF"
            fillOpacity="0.04"
          />
          <polygon
            points="32,32 57,17.5 57,46.5"
            fill="#00E5D1"
            fillOpacity="0.06"
          />
          <polygon
            points="32,7.5 53,19.5 53,44.5 32,56.5 11,44.5 11,19.5"
            fill="none"
            stroke="#2E2E3D"
            strokeWidth="0.9"
          />

          {/* Circuit-node accents on hex vertices */}
          <circle cx="32" cy="3" r="2.1" fill="#00E5D1" filter={`url(#glow-${uid})`} />
          <circle cx="57" cy="17.5" r="1.5" fill="#45FFF0" />
          <circle cx="7" cy="46.5" r="1.5" fill="#45FFF0" />
          <circle cx="32" cy="61" r="2.1" fill="#00E5D1" filter={`url(#glow-${uid})`} />

          {/* Interlocking Left "A" (brushed obsidian-titanium) */}
          <path
            d="M15.5 44.5L26.8 18.5H30.8L38.2 35.8L34.3 37.2L28.7 23.8L20.1 44.5H15.5Z"
            fill={`url(#metal-${uid})`}
          />

          {/* Interlocking Right "A" (electric turquoise neon core) */}
          <path
            d="M27.2 44.5L36.2 22.8H40.1L49 44.5H44.3L38.1 28.4L31.7 44.5H27.2Z"
            fill={`url(#neonEdge-${uid})`}
            filter={`url(#glow-${uid})`}
          />

          {/* Interlocking precision crossbar & neural node */}
          <path
            d="M21.5 37.5H33.5L35.2 34.4H43.6"
            stroke="#00E5D1"
            strokeWidth="1.9"
            strokeLinecap="square"
            filter={`url(#glow-${uid})`}
          />
          <circle cx="33.8" cy="35.8" r="1.9" fill="#E6FFFC" />
        </svg>
      </div>

      {/* Stacked uppercase geometric sans-serif wordmark */}
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="font-sans text-[13px] font-bold tracking-[0.26em] text-[#0B1215] dark:text-white uppercase whitespace-nowrap transition-colors">
            AXOIN
          </span>
          <span className="mt-1 font-sans text-[9.5px] font-semibold tracking-[0.34em] text-[#008A7E] dark:text-[#00E5D1] uppercase whitespace-nowrap transition-colors">
            ASSIST
          </span>
        </span>
      )}
    </div>
  );
};
