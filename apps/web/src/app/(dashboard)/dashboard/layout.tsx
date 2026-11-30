import type { Metadata } from "next";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { getViewer } from "@/lib/auth/session";
import { signOutAction } from "@/lib/auth/actions";

export const metadata: Metadata = { title: { default: "Dashboard", template: "%s · Axion Dashboard" }, robots: { index: false } };

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const viewer = await getViewer();
  return (
    <DashboardShell
      signOut={signOutAction}
      viewer={{
        demo: viewer.demo,
        name: viewer.user.name,
        email: viewer.user.email,
        workspace: viewer.workspace.name,
        plan: viewer.workspace.plan,
        credits: viewer.workspace.creditBalance,
        isSuperadmin: viewer.user.isSuperadmin,
      }}
    >
      {children}
    </DashboardShell>
  );
}
