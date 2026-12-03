import { PageHeader, Panel } from "@/components/dashboard/ui";
import { AdminNameForm } from "@/components/admin/AdminProfileForms";
import { PasswordForm } from "@/components/account/PasswordForm";
import { changeMyAdminPassword } from "@/lib/admin/account-actions";
import { requireAdmin } from "@/lib/admin/session";
import { getDb } from "@axion/db";

export const metadata = { title: "Your profile" };

export default async function AdminProfilePage() {
  const admin = await requireAdmin({ path: "/admin/profile" });
  const locked = !admin.editable && !!getDb();
  return (
    <>
      <PageHeader title="Your profile" description="Your name, sign-in email and password." />
      {locked && (
        <p role="note" className="mb-6 rounded-xl border border-amber-400/40 bg-amber-400/10 px-4 py-3 text-sm">
          This login is set in the server settings, so it can’t be changed here yet. Run the admin setup on the database to manage it from the panel.
        </p>
      )}
      <div className="grid xl:grid-cols-2 gap-6">
        <Panel title="Profile">
          <AdminNameForm name={admin.name} email={admin.email} />
          <p className="mt-3 text-xs text-slate-500 dark:text-zinc-400">
            {admin.role === "master_admin" ? "Change sign-in emails on Team & access." : "To change your sign-in email, ask Ni Admin."}
          </p>
        </Panel>
        <Panel title="Password">
          <PasswordForm action={changeMyAdminPassword} />
          <p className="mt-3 text-xs text-slate-500 dark:text-zinc-400">Changing your password signs you out on your other devices. Forgot it? Use “Forgot password?” on the admin sign-in page.</p>
        </Panel>
      </div>
    </>
  );
}
