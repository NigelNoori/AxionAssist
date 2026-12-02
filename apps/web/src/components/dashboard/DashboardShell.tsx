"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { Bell, ChevronsLeft, ChevronsRight, LifeBuoy, LogOut, Menu, Phone, Search, Shield, X } from "lucide-react";
import { AxionLogo, AxionMark } from "@/components/brand/AxionLogo";
import { ThemeToggle } from "@/components/site/ThemeToggle";
import { DASHBOARD_NAV } from "./nav";
import { adminNavFor } from "@/components/admin/nav";
import { ADMIN_ROLE_LABEL, type AdminRole } from "@/lib/admin/roles";
import { NOTIFICATIONS } from "@/lib/demo-data";
import { SITE } from "@/lib/site";

export interface ShellViewer {
  demo: boolean;
  name: string;
  email: string;
  /** Client: business name. Admin: "Axion Assist". */
  workspace: string;
  plan?: string;
  /** Set for the admin panel. */
  adminRole?: AdminRole;
}

export function DashboardShell({
  viewer,
  signOut,
  children,
}: {
  viewer: ShellViewer;
  signOut: () => Promise<void>;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const admin = !!viewer.adminRole;
  const nav = viewer.adminRole ? adminNavFor(viewer.adminRole) : DASHBOARD_NAV;
  const home = admin ? "/admin" : "/dashboard";
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => setMobileOpen(false), [pathname]);
  useEffect(() => {
    try {
      setCollapsed(localStorage.getItem("axion-sidebar") === "collapsed");
    } catch {}
  }, []);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const toggleCollapsed = () => {
    setCollapsed((c) => {
      try {
        localStorage.setItem("axion-sidebar", c ? "expanded" : "collapsed");
      } catch {}
      return !c;
    });
  };

  const isActive = (href: string) => (href === home ? pathname === href || pathname === href + "/" : pathname.startsWith(href));
  const initials = viewer.name.split(" ").map((p) => p[0]).slice(0, 2).join("");

  const sidebar = (compact: boolean) => (
    <div className="flex h-full flex-col">
      <div className={`flex items-center h-16 px-4 ${compact ? "justify-center" : "justify-between"}`}>
        <Link href={home} aria-label="Home">{compact ? <AxionMark size={20} /> : <AxionLogo size="sm" />}</Link>
      </div>
      {!compact && (
        <div className="mx-3 mb-3 rounded-xl border border-[#D5E1E3] dark:border-[#22222C] px-3 py-2.5">
          <div className="text-[11px] text-slate-500 dark:text-zinc-500">{admin ? "Signed in as" : "Your business"}</div>
          <div className="text-sm font-semibold truncate">{admin ? ADMIN_ROLE_LABEL[viewer.adminRole!] : viewer.workspace}</div>
        </div>
      )}
      <nav aria-label="Dashboard" className="flex-1 overflow-y-auto px-3 pb-4 space-y-5">
        {nav.map((group) => (
          <div key={group.group}>
            {!compact && <div className="px-2 mb-1.5 font-mono text-[10.5px] uppercase tracking-[0.16em] text-slate-400 dark:text-zinc-500">{group.group}</div>}
            <ul className="space-y-0.5">
              {group.items.map((item) => {
                const active = isActive(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      title={compact ? item.label : undefined}
                      aria-current={active ? "page" : undefined}
                      className={`flex items-center gap-3 rounded-lg px-2.5 py-2 text-[13.5px] transition-colors ${compact ? "justify-center" : ""} ${
                        active
                          ? "bg-[#00E5D1]/12 text-[#007A70] dark:text-[#5CFFF0] font-medium"
                          : "text-slate-600 dark:text-zinc-400 hover:bg-slate-100 dark:hover:bg-[#16161D] hover:text-[#0B1215] dark:hover:text-white"
                      }`}
                    >
                      <item.icon className="w-4 h-4 shrink-0" />
                      {!compact && item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>
      {!compact && !admin && (
        <div className="m-3 rounded-xl border border-[#00E5D1]/30 bg-[#00E5D1]/8 p-3.5 text-xs">
          <div className="font-medium">Need a hand?</div>
          <p className="mt-1 text-slate-600 dark:text-zinc-400">Your Axion team is a message away.</p>
          <div className="mt-2.5 flex flex-col gap-1.5">
            <Link href="/dashboard/requests" className="inline-flex items-center gap-1.5 text-[#008A7E] dark:text-[#00E5D1] font-medium"><LifeBuoy className="w-3.5 h-3.5" /> Send a request</Link>
            <a href={`tel:${SITE.phone.replace(/[^\d+]/g, "")}`} className="inline-flex items-center gap-1.5 text-slate-600 dark:text-zinc-400"><Phone className="w-3.5 h-3.5" /> {SITE.phone}</a>
          </div>
        </div>
      )}
      {!compact && admin && (
        <div className="m-3 rounded-xl border border-[#D5E1E3] dark:border-[#22222C] p-3 text-xs flex items-center gap-2">
          <Shield className="w-3.5 h-3.5 text-[#008A7E] dark:text-[#00E5D1]" />
          <span className="text-slate-600 dark:text-zinc-400">{viewer.adminRole === "master_admin" ? "Full access" : "Agents, builds, leads & marketing"}</span>
        </div>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F3F6F7] dark:bg-[#08080B]">
      {viewer.demo && (
        <div className="bg-[#00E5D1] text-[#070709] text-xs font-medium text-center px-4 py-1.5">
          {admin ? "Admin panel — sample client data until the database is connected." : "Demo mode — sample data for an example business."}
        </div>
      )}
      <div className="flex">
        {/* Desktop sidebar */}
        <aside className={`hidden lg:block sticky top-0 h-screen shrink-0 border-r border-[#D5E1E3] dark:border-[#22222C] bg-white dark:bg-[#0B0B0F] transition-[width] duration-200 ${collapsed ? "w-[68px]" : "w-[248px]"}`}>
          {sidebar(collapsed)}
          <button
            type="button"
            onClick={toggleCollapsed}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            className="absolute -right-3 top-20 w-6 h-6 rounded-full border border-[#D5E1E3] dark:border-[#22222C] bg-white dark:bg-[#111116] flex items-center justify-center cursor-pointer"
          >
            {collapsed ? <ChevronsRight className="w-3.5 h-3.5" /> : <ChevronsLeft className="w-3.5 h-3.5" />}
          </button>
        </aside>

        {/* Mobile drawer */}
        {mobileOpen && (
          <div className="lg:hidden fixed inset-0 z-50">
            <div className="absolute inset-0 bg-black/50" onClick={() => setMobileOpen(false)} />
            <aside className="absolute left-0 top-0 bottom-0 w-[280px] bg-white dark:bg-[#0B0B0F] border-r border-[#22222C]">
              <button onClick={() => setMobileOpen(false)} aria-label="Close menu" className="absolute right-3 top-4 w-8 h-8 flex items-center justify-center cursor-pointer"><X className="w-4 h-4" /></button>
              {sidebar(false)}
            </aside>
          </div>
        )}

        <div className="flex-1 min-w-0">
          <header className="sticky top-0 z-30 h-16 flex items-center gap-3 px-4 sm:px-6 border-b border-[#D5E1E3] dark:border-[#22222C] bg-[#F3F6F7]/85 dark:bg-[#08080B]/85 backdrop-blur-xl">
            <button onClick={() => setMobileOpen(true)} aria-label="Open menu" className="lg:hidden w-9 h-9 rounded-lg border border-[#D5E1E3] dark:border-[#22222C] flex items-center justify-center cursor-pointer"><Menu className="w-4 h-4" /></button>
            <button
              onClick={() => setPaletteOpen(true)}
              className="flex-1 max-w-md flex items-center gap-2.5 h-9 px-3 rounded-lg border border-[#D5E1E3] dark:border-[#22222C] bg-white dark:bg-[#0D0D12] text-sm text-slate-500 dark:text-zinc-500 cursor-pointer"
            >
              <Search className="w-4 h-4" /> <span className="hidden sm:inline">Search or jump to…</span>
              <kbd className="ml-auto hidden sm:inline font-mono text-[10px] px-1.5 py-0.5 rounded border border-[#D5E1E3] dark:border-[#2A2A38]">⌘K</kbd>
            </button>
            <div className="ml-auto flex items-center gap-2">
              {admin ? (
                <span className="hidden sm:inline-flex items-center gap-1.5 h-9 px-3 rounded-lg bg-red-500/12 text-red-600 dark:text-red-300 text-xs font-mono"><Shield className="w-3.5 h-3.5" /> {ADMIN_ROLE_LABEL[viewer.adminRole!].toUpperCase()}</span>
              ) : (
                <>
                  <Link href="/dashboard/requests" className="hidden sm:inline-flex items-center gap-1.5 h-9 px-3 rounded-lg bg-[#00E5D1] text-[#070709] text-sm font-semibold"><LifeBuoy className="w-4 h-4" /> Request a change</Link>
                  <Notifications />
                </>
              )}
              <ThemeToggle className="!w-9 !h-9 !rounded-lg" />
              <UserMenu initials={initials} name={viewer.name} email={viewer.email} signOut={signOut} admin={admin} />
            </div>
          </header>
          <main id="main" className="px-4 sm:px-6 lg:px-8 py-8 max-w-[1400px] mx-auto">{children}</main>
        </div>
      </div>
      {paletteOpen && <CommandPalette nav={nav} admin={admin} onClose={() => setPaletteOpen(false)} />}
    </div>
  );
}

function UserMenu({ initials, name, email, signOut, admin }: { initials: string; name: string; email: string; signOut: () => Promise<void>; admin: boolean }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const close = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);
  return (
    <div ref={ref} className="relative">
      <button onClick={() => setOpen((v) => !v)} aria-label="Account menu" aria-expanded={open} className="w-9 h-9 rounded-full bg-gradient-to-br from-[#00E5D1] to-[#008A7E] text-[#070709] text-xs font-bold cursor-pointer">
        {initials}
      </button>
      {open && (
        <div className="absolute right-0 mt-2 w-60 rounded-xl border border-[#D5E1E3] dark:border-[#22222C] bg-white dark:bg-[#111116] shadow-2xl p-1.5 text-sm">
          <div className="px-3 py-2">
            <div className="font-medium truncate">{name}</div>
            <div className="text-xs text-slate-500 dark:text-zinc-400 truncate">{email}</div>
          </div>
          <div className="h-px my-1 bg-[#D5E1E3] dark:bg-[#22222C]" />
          {!admin && (
            <>
              <Link href="/dashboard/settings" className="block px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-[#16161D]">Settings</Link>
              <Link href="/dashboard/billing" className="block px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-[#16161D]">Billing</Link>
            </>
          )}
          <Link href="/" className="block px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-[#16161D]">Website</Link>
          <form action={signOut}>
            <button className="w-full text-left flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-[#16161D] cursor-pointer"><LogOut className="w-4 h-4" /> Sign out</button>
          </form>
        </div>
      )}
    </div>
  );
}

function CommandPalette({ onClose, nav, admin }: { onClose: () => void; nav: typeof DASHBOARD_NAV; admin: boolean }) {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [idx, setIdx] = useState(0);
  const items = useMemo(() => {
    const all = [
      ...nav.flatMap((g) => g.items.map((i) => ({ label: i.label, href: i.href, hint: g.group }))),
      ...(admin
        ? [{ label: "Open agent builder", href: "/admin/agents", hint: "Action" }]
        : [
            { label: "Request a website change", href: "/dashboard/requests", hint: "Action" },
            { label: "Update business hours", href: "/dashboard/business-info", hint: "Action" },
            { label: "Reply to reviews", href: "/dashboard/reviews", hint: "Action" },
          ]),
    ];
    return all.filter((i) => i.label.toLowerCase().includes(q.toLowerCase()));
  }, [q, nav, admin]);

  const go = (href: string) => {
    onClose();
    router.push(href);
  };

  return (
    <div role="dialog" aria-modal="true" aria-label="Command palette" className="fixed inset-0 z-[60] flex items-start justify-center pt-[12vh] px-4 bg-black/50 backdrop-blur-sm" onClick={onClose}>
      <div onClick={(e) => e.stopPropagation()} className="w-full max-w-lg rounded-2xl border border-[#D5E1E3] dark:border-[#22222C] bg-white dark:bg-[#0F0F14] shadow-2xl overflow-hidden">
        <div className="flex items-center gap-3 px-4 border-b border-[#D5E1E3] dark:border-[#22222C]">
          <Search className="w-4 h-4 text-slate-400" />
          <input
            autoFocus
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setIdx(0);
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") setIdx((i) => Math.min(items.length - 1, i + 1));
              if (e.key === "ArrowUp") setIdx((i) => Math.max(0, i - 1));
              if (e.key === "Enter" && items[idx]) go(items[idx].href);
              if (e.key === "Escape") onClose();
            }}
            placeholder="Type a command or page…"
            className="flex-1 h-12 bg-transparent outline-none text-sm"
          />
        </div>
        <ul className="max-h-80 overflow-y-auto p-1.5">
          {items.map((item, i) => (
            <li key={item.href + item.label}>
              <button
                onMouseEnter={() => setIdx(i)}
                onClick={() => go(item.href)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm cursor-pointer ${i === idx ? "bg-[#00E5D1]/12 text-[#007A70] dark:text-[#5CFFF0]" : ""}`}
              >
                {item.label}
                <span className="text-[11px] font-mono text-slate-400">{item.hint}</span>
              </button>
            </li>
          ))}
          {items.length === 0 && <li className="px-3 py-6 text-center text-sm text-slate-500">No results</li>}
        </ul>
      </div>
    </div>
  );
}

function Notifications() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const unread = NOTIFICATIONS.filter((n) => n.unread).length;
  useEffect(() => {
    const close = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);
  return (
    <div ref={ref} className="relative">
      <button onClick={() => setOpen((v) => !v)} aria-label={`Notifications (${unread} unread)`} aria-expanded={open} className="relative w-9 h-9 rounded-lg border border-[#D5E1E3] dark:border-[#22222C] flex items-center justify-center cursor-pointer">
        <Bell className="w-4 h-4" />
        {unread > 0 && <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#00E5D1]" />}
      </button>
      {open && (
        <div className="absolute right-0 mt-2 w-80 rounded-xl border border-[#D5E1E3] dark:border-[#22222C] bg-white dark:bg-[#111116] shadow-2xl p-1.5 text-sm z-40">
          <div className="px-3 py-2 text-xs font-semibold text-slate-500 dark:text-zinc-400">Notifications</div>
          {NOTIFICATIONS.map((n) => (
            <Link key={n.id} href={n.href} onClick={() => setOpen(false)} className="flex gap-2.5 px-3 py-2.5 rounded-lg hover:bg-slate-100 dark:hover:bg-[#16161D]">
              <span className={`mt-1.5 w-1.5 h-1.5 shrink-0 rounded-full ${n.unread ? "bg-[#00E5D1]" : "bg-transparent"}`} />
              <span className="min-w-0">
                <span className="block font-medium truncate">{n.title}</span>
                <span className="block text-xs text-slate-500 dark:text-zinc-400 truncate">{n.body}</span>
                <span className="block text-[11px] font-mono text-slate-400 mt-0.5">{n.time}</span>
              </span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
