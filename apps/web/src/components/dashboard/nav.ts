import {
  BarChart3,
  Bell,
  Bot,
  CreditCard,
  FileStack,
  FolderGit2,
  KeyRound,
  LayoutDashboard,
  LayoutTemplate,
  LifeBuoy,
  Megaphone,
  MessageSquare,
  Plug,
  Settings,
  Users,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
}

export const DASHBOARD_NAV: { group: string; items: NavItem[] }[] = [
  {
    group: "Workspace",
    items: [
      { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
      { label: "AI Chat", href: "/dashboard/chat", icon: MessageSquare },
      { label: "Agents", href: "/dashboard/agents", icon: Bot },
      { label: "Projects", href: "/dashboard/projects", icon: FolderGit2 },
      { label: "Templates", href: "/dashboard/templates", icon: LayoutTemplate },
    ],
  },
  {
    group: "Grow",
    items: [
      { label: "Marketing Hub", href: "/dashboard/marketing", icon: Megaphone },
      { label: "Analytics", href: "/dashboard/analytics", icon: BarChart3 },
      { label: "Files & Knowledge", href: "/dashboard/files", icon: FileStack },
      { label: "Integrations", href: "/dashboard/integrations", icon: Plug },
    ],
  },
  {
    group: "Account",
    items: [
      { label: "Team", href: "/dashboard/team", icon: Users },
      { label: "Billing", href: "/dashboard/billing", icon: CreditCard },
      { label: "API Keys", href: "/dashboard/api-keys", icon: KeyRound },
      { label: "Notifications", href: "/dashboard/notifications", icon: Bell },
      { label: "Support", href: "/dashboard/support", icon: LifeBuoy },
      { label: "Settings", href: "/dashboard/settings", icon: Settings },
    ],
  },
];
