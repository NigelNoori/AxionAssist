"use client";

import { OculonLogo } from "@/components/brand/OculonLogo";

/** Kept for compatibility with the original landing page components. */
export function BrandLogo(props: { compact?: boolean; size?: "sm" | "md" | "lg"; className?: string }) {
  return <OculonLogo {...props} />;
}
