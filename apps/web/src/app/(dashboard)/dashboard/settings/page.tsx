import { CalendarDays, MapPin, MessageCircle, Phone } from "lucide-react";
import { Badge, Button, PageHeader, Panel } from "@/components/dashboard/ui";
import { getViewer } from "@/lib/auth/session";

export const metadata = { title: "Settings" };

const field = "mt-1 w-full rounded-xl border border-[#D5E1E3] dark:border-[#22222C] bg-transparent px-3.5 py-2 text-sm outline-none focus:border-[#00E5D1]";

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
      <PageHeader title="Settings" description="Your profile, business details, alerts, team and connected accounts." />
      <div className="grid xl:grid-cols-2 gap-6">
        <Panel title="Your profile">
          <form className="space-y-3">
            <label className="block text-sm">Name<input defaultValue={viewer.user.name} className={field} /></label>
            <label className="block text-sm">Email (used to sign in)<input defaultValue={viewer.user.email} disabled className={`${field} opacity-60`} /></label>
            <label className="block text-sm">Mobile for urgent alerts<input type="tel" placeholder="(403) 555-0000" className={field} /></label>
            <button className="px-4 py-2 rounded-xl bg-[#00E5D1] text-[#070709] text-sm font-semibold cursor-pointer">Save</button>
          </form>
        </Panel>
        <Panel title="Business">
          <form className="space-y-3">
            <label className="block text-sm">Business name<input defaultValue={viewer.workspace.name} className={field} /></label>
            <label className="block text-sm">Main phone<input defaultValue="(403) 555-0100" className={field} /></label>
            <label className="block text-sm">Address<input defaultValue="123 Example Ave SE, Calgary, AB" className={field} /></label>
            <button className="px-4 py-2 rounded-xl bg-[#00E5D1] text-[#070709] text-sm font-semibold cursor-pointer">Save</button>
          </form>
        </Panel>
        <Panel title="How should we alert you?">
          <ul className="space-y-3 text-sm">
            {[
              ["Text me when a caller has an emergency", true],
              ["Text me for every new booking", false],
              ["Email me new leads right away", true],
              ["Email me new Google reviews", true],
              ["Daily summary email (7 am)", true],
              ["Monthly results report", true],
            ].map(([n, on]) => (
              <li key={String(n)} className="flex items-center justify-between gap-4">
                <span>{n}</span>
                <input type="checkbox" defaultChecked={Boolean(on)} className="w-4 h-4 accent-[#00E5D1]" aria-label={String(n)} />
              </li>
            ))}
          </ul>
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
                <span className="w-9 h-9 rounded-lg bg-[#00E5D1]/12 text-[#008A7E] dark:text-[#00E5D1] flex items-center justify-center"><c.icon className="w-4 h-4" /></span>
                <div className="flex-1"><div className="font-medium">{c.name}</div><div className="text-xs text-slate-500 dark:text-zinc-400">{c.detail}</div></div>
                {c.status === "connected" ? <Badge tone="connected">connected</Badge> : <Button href="/dashboard/requests" size="sm">Ask us to connect</Button>}
              </li>
            ))}
          </ul>
          <p className="px-5 py-3 text-xs text-slate-500 dark:text-zinc-400 border-t border-[#D5E1E3] dark:border-[#22222C]">Your Axion team sets up and maintains these connections for you. Your data is stored in Canada.</p>
        </Panel>
      </div>
    </>
  );
}
