"use client";

import { AxionLogo } from "@/components/brand/AxionLogo";

/** Kept for compatibility with the original landing page components. */
export function BrandLogo(props: { compact?: boolean; size?: "sm" | "md" | "lg"; className?: string }) {
  return <AxionLogo {...props} />;
}
