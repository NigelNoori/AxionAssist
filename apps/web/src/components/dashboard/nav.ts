import {
  Bot,
  CalendarCheck,
  CreditCard,
  Globe,
  Inbox,
  LayoutDashboard,
  LifeBuoy,
  Settings,
  Star,
  Store,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
}

/** Client (business owner) dashboard navigation. */
export const DASHBOARD_NAV: { group: string; items: NavItem[] }[] = [
  {
    group: "Your business",
    items: [
      { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
      { label: "Inbox", href: "/dashboard/inbox", icon: Inbox },
      { label: "Leads & bookings", href: "/dashboard/leads", icon: CalendarCheck },
      { label: "Reviews", href: "/dashboard/reviews", icon: Star },
    ],
  },
  {
    group: "Your services",
    items: [
      { label: "AI assistants", href: "/dashboard/assistants", icon: Bot },
      { label: "Website", href: "/dashboard/website", icon: Globe },
      { label: "Business info", href: "/dashboard/business-info", icon: Store },
    ],
  },
  {
    group: "Account",
    items: [
      { label: "Requests & help", href: "/dashboard/requests", icon: LifeBuoy },
      { label: "Billing", href: "/dashboard/billing", icon: CreditCard },
      { label: "Settings", href: "/dashboard/settings", icon: Settings },
    ],
  },
];
