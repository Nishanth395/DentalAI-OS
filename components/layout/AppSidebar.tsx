"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  Users,
  Calendar,
  Stethoscope,
  CreditCard,
  BarChart3,
  Bot,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  X,
  Activity,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useSidebar } from "@/contexts/SidebarContext";

// ─── Types ─────────────────────────────────────────────────────────────────────
interface NavItem {
  label: string;
  href: string;
  icon: React.ElementType;
  badge?: string | number;
  badgeVariant?: "primary" | "teal" | "amber" | "red";
  isNew?: boolean;
  isDanger?: boolean;
}

interface NavSection {
  title: string;
  items: NavItem[];
}

// ─── Navigation config ─────────────────────────────────────────────────────────
const NAV_SECTIONS: NavSection[] = [
  {
    title: "Workspace",
    items: [
      { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    ],
  },
  {
    title: "Clinic",
    items: [
      { label: "Patients", href: "/dashboard/patients", icon: Users, badge: 1284 },
      { label: "Appointments", href: "/dashboard/appointments", icon: Calendar, badge: 24, badgeVariant: "teal" },
      { label: "Consultation", href: "/dashboard/consultation", icon: Stethoscope, isNew: true },
    ],
  },
  {
    title: "Finance",
    items: [
      { label: "Billing", href: "/dashboard/billing", icon: CreditCard },
      { label: "Reports", href: "/dashboard/reports", icon: BarChart3 },
    ],
  },
  {
    title: "AI Suite",
    items: [
      { label: "AI Assistant", href: "/dashboard/ai-assistant", icon: Bot, isNew: true },
    ],
  },
];

const BOTTOM_ITEMS: NavItem[] = [
  { label: "Settings", href: "/dashboard/settings", icon: Settings },
  { label: "Logout", href: "#", icon: LogOut, isDanger: true },
];

// ─── Badge ──────────────────────────────────────────────────────────────────────
function NavBadge({
  value,
  variant = "teal",
}: {
  value: string | number;
  variant?: "primary" | "teal" | "amber" | "red";
}) {
  const colors: Record<string, string> = {
    primary: "bg-teal-500/15 text-teal-600 dark:text-teal-400",
    teal: "bg-teal-500/15 text-teal-600 dark:text-teal-400",
    amber: "bg-amber-500/15 text-amber-600 dark:text-amber-400",
    red: "bg-red-500/15 text-red-600 dark:text-red-400",
  };
  return (
    <span
      className={cn(
        "ml-auto text-[10px] font-bold px-1.5 py-0.5 rounded-full tabular-nums shrink-0",
        colors[variant]
      )}
    >
      {typeof value === "number" && value > 999 ? "999+" : value}
    </span>
  );
}

// ─── Nav Item ─────────────────────────────────────────────────────────────────
function SidebarNavItem({
  item,
  isCollapsed,
}: {
  item: NavItem;
  isCollapsed: boolean;
}) {
  const pathname = usePathname();
  const isActive =
    pathname === item.href ||
    (item.href !== "/dashboard" && item.href !== "#" && pathname.startsWith(item.href + "/"));

  return (
    <Link
      href={item.href}
      aria-current={isActive ? "page" : undefined}
      className={cn(
        "group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium",
        "transition-all duration-200 select-none cursor-pointer",
        isActive
          ? "bg-teal-500/10 text-teal-700 dark:text-teal-300 border border-teal-500/20 shadow-sm"
          : item.isDanger
          ? "text-red-500/80 hover:bg-red-500/10 hover:text-red-500"
          : "text-slate-600 dark:text-slate-400 hover:bg-slate-100/80 dark:hover:bg-white/[0.05] hover:text-slate-900 dark:hover:text-slate-100",
        isCollapsed ? "justify-center px-2.5" : ""
      )}
    >
      {/* Active left indicator bar */}
      {isActive && (
        <motion.div
          layoutId="activeBar"
          className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 rounded-full bg-teal-500"
          transition={{ type: "spring", stiffness: 500, damping: 35 }}
        />
      )}

      {/* Icon */}
      <item.icon
        className={cn(
          "h-[18px] w-[18px] shrink-0 transition-colors",
          isActive
            ? "text-teal-600 dark:text-teal-400"
            : item.isDanger
            ? "text-red-500/70"
            : "text-slate-500 dark:text-slate-500 group-hover:text-slate-700 dark:group-hover:text-slate-300"
        )}
        aria-hidden="true"
      />

      {/* Label + accessories */}
      <AnimatePresence initial={false}>
        {!isCollapsed && (
          <motion.div
            className="flex flex-1 items-center min-w-0"
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -8 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
          >
            <span className="flex-1 truncate">{item.label}</span>

            {item.isNew && (
              <span className="ml-2 text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-full bg-teal-500 text-white shrink-0">
                New
              </span>
            )}

            {item.badge !== undefined && !item.isNew && (
              <NavBadge value={item.badge} variant={item.badgeVariant ?? "teal"} />
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Collapsed tooltip */}
      {isCollapsed && (
        <div className="absolute left-full ml-3 z-50 pointer-events-none hidden group-hover:flex items-center">
          <div className="whitespace-nowrap rounded-lg border border-slate-200 dark:border-white/10 bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 shadow-xl">
            {item.label}
            {item.isNew && (
              <span className="ml-2 text-[8px] font-bold uppercase tracking-wider px-1 py-0.5 rounded-full bg-teal-500 text-white">
                New
              </span>
            )}
            {item.badge !== undefined && !item.isNew && (
              <span className="ml-2 text-[9px] font-bold text-teal-600 dark:text-teal-400">{item.badge}</span>
            )}
          </div>
        </div>
      )}
    </Link>
  );
}

// ─── Main Sidebar ─────────────────────────────────────────────────────────────
export function AppSidebar() {
  const { isOpen, isCollapsed, toggleCollapse, close } = useSidebar();

  return (
    <>
      {/* Mobile backdrop */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="sidebar-backdrop"
            className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={close}
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      {/* Sidebar panel */}
      <motion.aside
        className={cn(
          "fixed top-[var(--topbar-height)] left-0 z-40",
          "h-[calc(100dvh-var(--topbar-height))] flex flex-col overflow-hidden",
          "border-r border-slate-200/70 dark:border-white/[0.06]",
          "bg-white/80 dark:bg-slate-950/80 backdrop-blur-2xl",
          "shadow-[4px_0_40px_-4px_rgba(0,0,0,0.06)]"
        )}
        animate={{
          width: isOpen
            ? isCollapsed
              ? "var(--sidebar-collapsed-width)"
              : "var(--sidebar-width)"
            : 0,
          opacity: isOpen ? 1 : 0,
        }}
        transition={{ type: "spring", stiffness: 400, damping: 40, mass: 0.8 }}
        aria-label="Main navigation"
        role="navigation"
      >
        {/* ── Logo strip ──────────────────────────────────────────────── */}
        <div
          className={cn(
            "flex items-center shrink-0 border-b border-slate-200/70 dark:border-white/[0.06]",
            isCollapsed ? "justify-center h-14 px-3" : "justify-between h-14 px-4"
          )}
        >
          <AnimatePresence mode="wait" initial={false}>
            {!isCollapsed ? (
              <motion.div
                key="logo-full"
                className="flex items-center gap-2.5"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-teal-400 to-teal-600 shadow-md shadow-teal-500/30">
                  <Activity className="h-4 w-4 text-white" />
                </div>
                <div className="leading-none">
                  <p className="text-sm font-bold text-slate-900 dark:text-white tracking-tight">
                    Dental<span className="text-teal-500">AI</span>
                  </p>
                  <p className="text-[9px] font-semibold uppercase tracking-[0.14em] text-slate-400 dark:text-slate-500 mt-0.5">
                    OS Platform
                  </p>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="logo-collapsed"
                className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-teal-400 to-teal-600 shadow-md shadow-teal-500/30"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
              >
                <Activity className="h-4 w-4 text-white" />
              </motion.div>
            )}
          </AnimatePresence>

          {!isCollapsed && (
            <button
              onClick={close}
              className="lg:hidden flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 dark:hover:bg-white/[0.05] transition-colors"
              aria-label="Close sidebar"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* ── Navigation ──────────────────────────────────────────────── */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden no-scrollbar py-4 px-2 space-y-5">
          {NAV_SECTIONS.map((section) => (
            <div key={section.title}>
              <AnimatePresence initial={false}>
                {!isCollapsed ? (
                  <motion.p
                    key="section-title"
                    className="mb-1.5 px-3 text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-400 dark:text-slate-600"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.15 }}
                  >
                    {section.title}
                  </motion.p>
                ) : (
                  <div className="mx-2 mb-2 h-px bg-slate-200 dark:bg-white/[0.05]" />
                )}
              </AnimatePresence>

              <div className="flex flex-col gap-0.5">
                {section.items.map((item) => (
                  <SidebarNavItem key={item.href} item={item} isCollapsed={isCollapsed} />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* ── Bottom items ────────────────────────────────────────────── */}
        <div className="shrink-0 border-t border-slate-200/70 dark:border-white/[0.06] px-2 py-3 space-y-0.5">
          {BOTTOM_ITEMS.map((item) => (
            <SidebarNavItem key={item.label} item={item} isCollapsed={isCollapsed} />
          ))}
        </div>

        {/* ── Collapse toggle (desktop) ────────────────────────────────── */}
        <div className="hidden lg:block shrink-0 border-t border-slate-200/70 dark:border-white/[0.06] p-2">
          <button
            onClick={toggleCollapse}
            className={cn(
              "flex w-full items-center gap-3 rounded-xl px-3 py-2 text-xs font-medium",
              "text-slate-400 dark:text-slate-500",
              "transition-all duration-200 hover:bg-slate-100 dark:hover:bg-white/[0.05] hover:text-slate-600 dark:hover:text-slate-300",
              isCollapsed && "justify-center px-2"
            )}
            aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {isCollapsed ? (
              <ChevronRight className="h-4 w-4" />
            ) : (
              <>
                <ChevronLeft className="h-4 w-4" />
                <span>Collapse</span>
              </>
            )}
          </button>
        </div>
      </motion.aside>
    </>
  );
}
