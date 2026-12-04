import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { adminLogout } from "@/lib/admin/actions";
import { changeMyAdminPassword } from "@/lib/admin/account-actions";
import { ForcedPasswordChange } from "@/components/account/ForcedPasswordChange";
import { requireAdmin } from "@/lib/admin/session";
import { adminLabel } from "@/lib/admin/roles";

export const dynamic = "force-dynamic";

export default async function AdminPanelLayout({ children }: { children: React.ReactNode }) {
  const admin = await requireAdmin();
  // After Ni Admin resets this admin's password, they must choose their own before using the panel.
  if (admin.mustChangePassword) {
    return <ForcedPasswordChange action={changeMyAdminPassword} signOut={adminLogout} name={admin.name} />;
  }
  return (
    <DashboardShell
      signOut={adminLogout}
      viewer={{ demo: !process.env.DATABASE_URL, name: adminLabel(admin.name), email: admin.email, workspace: "Oculon Studio", adminRole: admin.role }}
    >
      {children}
    </DashboardShell>
  );
}
