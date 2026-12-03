import {

  Bot,
  CalendarDays,

  CreditCard,
  Hammer,
  Inbox,
  LayoutDashboard,
  Megaphone,
  ScrollText,
  Settings,
  UserPlus,
  Users,
  UsersRound,
} from "lucide-react";
import { canAccess, type AdminRole } from "@/lib/admin/roles";
import type { NavItem } from "@/components/dashboard/nav";

/** Admin navigation. Items under master-only paths are hidden for the agents admin. */
const ALL: { group: string; items: NavItem[] }[] = [
  {
    group: "Today",
    items: [
      { label: "Overview", href: "/admin", icon: LayoutDashboard },
      { label: "Client requests", href: "/admin/requests", icon: Inbox },
      { label: "Meetings", href: "/admin/meetings", icon: CalendarDays },
    ],
  },
  {
    group: "Build & run",
    items: [
      { label: "Builds & progress", href: "/admin/builds", icon: Hammer },
      { label: "AI agents", href: "/admin/agents", icon: Bot },
    ],
  },
  {
    group: "Grow",
    items: [
      { label: "Sales leads", href: "/admin/leads", icon: UserPlus },
      { label: "Marketing", href: "/admin/marketing", icon: Megaphone },
      { label: "Clients", href: "/admin/clients", icon: Users },
    ],
  },
  {
    group: "Business",
    items: [
      { label: "Billing & revenue", href: "/admin/billing", icon: CreditCard },
      { label: "Settings", href: "/admin/settings", icon: Settings },
    ],
  },
  {
    group: "Master admin",
    items: [
      { label: "Team & access", href: "/admin/team", icon: UsersRound },
      { label: "Audit log", href: "/admin/audit", icon: ScrollText },
    ],
  },
];

export function adminNavFor(role: AdminRole) {
  return ALL.map((g) => ({ ...g, items: g.items.filter((i) => canAccess(role, i.href)) })).filter((g) => g.items.length);
}

