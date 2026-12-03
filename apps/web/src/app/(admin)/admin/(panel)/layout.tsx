import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { adminLogout } from "@/lib/admin/actions";
import { requireAdmin } from "@/lib/admin/session";
import { adminLabel } from "@/lib/admin/roles";

export const dynamic = "force-dynamic";

export default async function AdminPanelLayout({ children }: { children: React.ReactNode }) {
  const admin = await requireAdmin();
  return (
    <DashboardShell
      signOut={adminLogout}
      viewer={{ demo: !process.env.DATABASE_URL, name: adminLabel(admin.name), email: admin.email, workspace: "Axion Assist", adminRole: admin.role }}
    >
      {children}
    </DashboardShell>
  );
}
