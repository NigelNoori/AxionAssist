import Link from "next/link";
import { PageHeader } from "@/components/dashboard/ui";
import { NOTIFICATIONS } from "@/lib/demo-data";

export const metadata = { title: "Notifications" };

export default function NotificationsPage() {
  return (
    <>
      <PageHeader title="Notifications" description="Agent approvals, failures, billing alerts and team activity." />
      <ul className="rounded-2xl border border-[#D5E1E3] dark:border-[#22222C] bg-white dark:bg-[#0D0D12] divide-y divide-[#D5E1E3] dark:divide-[#22222C]">
        {NOTIFICATIONS.map((n) => (
          <li key={n.id} className="flex gap-4 px-5 py-4">
            <span className={`mt-1.5 w-2 h-2 rounded-full shrink-0 ${n.unread ? "bg-[#00E5D1]" : "bg-transparent"}`} aria-label={n.unread ? "Unread" : undefined} />
            <div className="flex-1">
              <div className={`text-sm ${n.unread ? "font-semibold" : ""}`}>{n.title}</div>
              {n.body && <div className="text-sm text-slate-600 dark:text-zinc-400">{n.body}</div>}
            </div>
            <div className="text-xs text-slate-500 whitespace-nowrap">{n.time}</div>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-xs text-slate-500">Choose what you get emailed about in <Link href="/dashboard/settings" className="underline">Settings</Link>.</p>
    </>
  );
}
