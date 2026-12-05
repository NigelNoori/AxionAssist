import { CalendarDays, MapPin, MessageCircle, Phone } from "lucide-react";
import { Badge, Button, PageHeader, Panel } from "@/components/dashboard/ui";
import { getViewer } from "@/lib/auth/session";
import { AlertsForm, BusinessForm, ProfileForm } from "@/components/account/ClientSettingsForms";
import { PasswordForm } from "@/components/account/PasswordForm";
import { changeMyPassword } from "@/lib/actions/account";

export const metadata = { title: "Settings" };


const CONNECTIONS = [
  { icon: MapPin, name: "Google Business Profile", detail: "Reviews & review replies", status: "connected" },
  { icon: CalendarDays, name: "Google Calendar", detail: "Bookings from your assistants", status: "connected" },
  { icon: Phone, name: "Business phone number", detail: "(403) 555-0100 · after-hours forwarding", status: "connected" },
  { icon: MessageCircle, name: "Facebook & Instagram", detail: "Message replies", status: "not connected" },
];

const TEAM = [
  { name: "Sarah Chen", email: "sarah@bowriverplumbing.ca", role: "Owner" },
  { name: "Dev Patel", email: "office@bowriverplumbing.ca", role: "Office manager" },
];

export default async function SettingsPage() {
  const viewer = await getViewer();
  return (
    <>
      <PageHeader title="Settings" description="Your profile, password, business details, alerts, team and connected accounts." />
      <div className="grid xl:grid-cols-2 gap-6">
        <Panel title="Your profile">
          <ProfileForm name={viewer.user.name} email={viewer.user.email} alertPhone={viewer.user.alertPhone} />
        </Panel>
        <Panel title="Business">
          <BusinessForm name={viewer.workspace.name} phone={viewer.workspace.phone ?? (viewer.demo ? "(403) 555-0100" : "")} address={viewer.workspace.address ?? (viewer.demo ? "123 Example Ave SE, Calgary, AB" : "")} canEdit={viewer.role !== "member"} />
        </Panel>
        <Panel title={viewer.user.hasPassword === false ? "Set a password" : "Password"}>
          {viewer.user.hasPassword === false && (
            <p className="mb-3 text-sm text-slate-600 dark:text-zinc-400">You sign in with Google or an email link. Add a password to also sign in with your email and password.</p>
          )}
          <PasswordForm action={changeMyPassword} hasPassword={viewer.user.hasPassword !== false} />
          <p className="mt-3 text-xs text-slate-500 dark:text-zinc-400">Changing your password signs you out on your other devices.</p>
        </Panel>
        <Panel title="How should we alert you?">
          <AlertsForm prefs={viewer.user.notificationPrefs} />
        </Panel>
        <Panel title="Team" action={<Button href="/dashboard/requests" size="sm">Add a teammate</Button>} padded={false}>
          <ul className="divide-y divide-[#D5E1E3] dark:divide-[#22222C]">
            {TEAM.map((m) => (
              <li key={m.email} className="px-5 py-3.5 flex items-center justify-between gap-3 text-sm">
                <div><div className="font-medium">{m.name}</div><div className="text-xs text-slate-500 dark:text-zinc-400">{m.email}</div></div>
                <span className="text-xs text-slate-500 dark:text-zinc-400">{m.role}</span>
              </li>
            ))}
          </ul>
        </Panel>
        <Panel title="Connected accounts" className="xl:col-span-2" padded={false}>
          <ul className="divide-y divide-[#D5E1E3] dark:divide-[#22222C]">
            {CONNECTIONS.map((c) => (
              <li key={c.name} className="px-5 py-3.5 flex items-center gap-3 text-sm">
                <span className="w-9 h-9 rounded-lg bg-[#00E5D1]/12 text-[#007A70] dark:text-[#00E5D1] flex items-center justify-center"><c.icon className="w-4 h-4" /></span>
                <div className="flex-1"><div className="font-medium">{c.name}</div><div className="text-xs text-slate-500 dark:text-zinc-400">{c.detail}</div></div>
                {c.status === "connected" ? <Badge tone="connected">connected</Badge> : <Button href="/dashboard/requests" size="sm">Ask us to connect</Button>}
              </li>
            ))}
          </ul>
          <p className="px-5 py-3 text-xs text-slate-500 dark:text-zinc-400 border-t border-[#D5E1E3] dark:border-[#22222C]">Your Oculon team sets up and maintains these connections for you. Your data is encrypted and backed up daily.</p>
        </Panel>
      </div>
    </>
  );
}
