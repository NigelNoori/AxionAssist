import type { Metadata } from "next";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { getViewer } from "@/lib/auth/session";
import { signOutAction } from "@/lib/auth/actions";
import { changeMyPassword } from "@/lib/actions/account";
import { ForcedPasswordChange } from "@/components/account/ForcedPasswordChange";

/** Always render per request: the dashboard depends on who is signed in (never prerender it at build time). */
export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: { default: "Dashboard", template: "%s · Oculon Dashboard" }, robots: { index: false } };

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const viewer = await getViewer();
  // After an admin reset, the client must pick their own password before anything else.
  if (viewer.user.mustChangePassword) {
    return <ForcedPasswordChange action={changeMyPassword} signOut={signOutAction} name={viewer.user.name} />;
  }
  return (
    <DashboardShell
      signOut={signOutAction}
      viewer={{
        demo: viewer.demo,
        name: viewer.user.name,
        email: viewer.user.email,
        workspace: viewer.workspace.name,
        plan: viewer.workspace.plan,
      }}
    >
      {children}
    </DashboardShell>
  );
}
