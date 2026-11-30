import type { Metadata } from "next";
import { OnboardingFlow } from "@/components/auth/OnboardingFlow";

export const metadata: Metadata = { title: "Welcome" };

export default async function OnboardingPage({ searchParams }: { searchParams: Promise<{ plan?: string }> }) {
  const { plan } = await searchParams;
  return <OnboardingFlow initialPlan={plan} />;
}
