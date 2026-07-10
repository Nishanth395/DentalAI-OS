"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard, BarChart3, Calendar, Users, Stethoscope, Heart,
  Bot, Brain, CreditCard, FileText, Receipt, TrendingUp, Settings,
  UserCog, Bell, ChevronLeft, ChevronRight, Zap, X, MonitorSmartphone
} from "lucide-react";
import { cn } from "@/lib/utils";
import { DASHBOARD_SIDEBAR_GROUPS, APP_NAME, SMOOTH_TRANSITION } from "@/lib/constants";
import { useSidebar } from "@/contexts/SidebarContext";
import { Badge } from "@/components/ui/badge";
import type { SidebarItem } from "@/types";

// Icon registry
const ICON_MAP: Record<string, React.ElementType> = {
  LayoutDashboard, BarChart3, Calendar, Users, Stethoscope, Heart,
  Bot, Brain, CreditCard, FileText, Receipt, TrendingUp, Settings,
  UserCog, Bell, MonitorSmartphone,
};

function SidebarIcon({ name }: { name: string }) {
  const Icon = ICON_MAP[name];
  if (!Icon) return null;
  return <Icon className="h-4.5 w-4.5 shrink-0" aria-hidden="true" />;
}

interface SidebarNavItemProps {
  item: SidebarItem;
  isCollapsed: boolean;
}

function SidebarNavItem({ item, isCollapsed }: SidebarNavItemProps) {
  const pathname = usePathname();
  const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
  const isDisabled = item.isDisabled || !!item.badge?.toString().toLowerCase().includes("soon");

  return (
    <Link
      href={isDisabled ? "#" : item.href}
      aria-current={isActive ? "page" : undefined}
      aria-disabled={isDisabled}
      tabIndex={isDisabled ? -1 : 0}
      className={cn(
        "group relative flex items-center gap-3 rounded-xl px-3 py-2.5",
        "text-sm font-medium transition-all duration-200 ease-smooth",
        isActive
          ? "bg-primary text-white shadow-glow-primary"
          : "text-muted-foreground hover:bg-muted hover:text-foreground",
        isDisabled && "opacity-60 cursor-not-allowed pointer-events-none",
        isCollapsed && "justify-center px-2"
      )}
      onClick={(e) => isDisabled && e.preventDefault()}
    >
      <SidebarIcon name={item.icon} />

      <AnimatePresence initial={false}>
        {!isCollapsed && (
          <motion.span
            className="flex-1 truncate"
            initial={{ opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: "auto" }}
            exit={{ opacity: 0, width: 0 }}
            transition={{ duration: 0.2 }}
          >
            {item.label}
          </motion.span>
        )}
      </AnimatePresence>

      {/* Badge */}
      {item.badge && !isCollapsed && (
        <span
          className={cn(
            "text-[9px] font-bold px-1.5 py-0.5 rounded-full shrink-0",
            isActive
              ? "bg-white/20 text-white"
              : "bg-primary/10 text-primary"
          )}
        >
          {item.badge}
        </span>
      )}

      {/* Tooltip on collapsed */}
      {isCollapsed && (
        <div className="absolute left-full ml-3 z-50 hidden group-hover:flex">
          <div className="glass rounded-lg px-2.5 py-1.5 text-xs font-medium text-foreground shadow-glass-md whitespace-nowrap border border-border">
            {item.label}
            {item.badge && (
              <span className="ml-1.5 text-[9px] font-bold text-primary bg-primary/10 px-1 py-0.5 rounded-full">
                {item.badge}
              </span>
            )}
          </div>
        </div>
      )}
    </Link>
  );
}

export function Sidebar() {
  const { isOpen, isCollapsed, toggleCollapse, close } = useSidebar();

  return (
    <>
      {/* Mobile backdrop */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-30 bg-black/40 backdrop-blur-sm lg:hidden"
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
          "fixed top-[var(--topbar-height)] left-0 z-40 h-[calc(100dvh-var(--topbar-height))]",
          "flex flex-col border-r border-border bg-card shadow-glass",
          "overflow-hidden transition-none"
        )}
        animate={{
          width: isOpen
            ? isCollapsed ? "var(--sidebar-collapsed-width)" : "var(--sidebar-width)"
            : 0,
          opacity: isOpen ? 1 : 0,
        }}
        transition={{ ...SMOOTH_TRANSITION, duration: 0.25 }}
        aria-label="Sidebar navigation"
        role="navigation"
      >
        {/* Logo area */}
        <div
          className={cn(
            "flex items-center border-b border-border shrink-0",
            isCollapsed ? "justify-center h-14 px-2" : "justify-between h-14 px-4"
          )}
        >
          {!isCollapsed && (
            <Link href="/dashboard" className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-xl bg-gradient-primary">
                <Zap className="h-3.5 w-3.5 text-white" aria-hidden="true" />
              </div>
              <span className="text-sm font-bold text-foreground tracking-tight">
                Dental<span className="gradient-text">AI</span>
              </span>
            </Link>
          )}

          {isCollapsed && (
            <div className="flex h-7 w-7 items-center justify-center rounded-xl bg-gradient-primary">
              <Zap className="h-3.5 w-3.5 text-white" aria-hidden="true" />
            </div>
          )}

          {/* Close on mobile */}
          <button
            className="lg:hidden flex items-center justify-center h-7 w-7 rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
            onClick={close}
            aria-label="Close sidebar"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Nav groups */}
        <div className="flex-1 overflow-y-auto no-scrollbar py-4 px-2 flex flex-col gap-6">
          {DASHBOARD_SIDEBAR_GROUPS.map((group) => (
            <div key={group.label}>
              {!isCollapsed && (
                <p className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground/60">
                  {group.label}
                </p>
              )}
              {isCollapsed && (
                <div className="mb-2 h-px bg-border mx-2" aria-hidden="true" />
              )}
              <div className="flex flex-col gap-0.5">
                {group.items.map((item) => (
                  <SidebarNavItem
                    key={item.href}
                    item={item}
                    isCollapsed={isCollapsed}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Collapse toggle (desktop only) */}
        <div className="border-t border-border p-2 shrink-0 hidden lg:block">
          <button
            onClick={toggleCollapse}
            className={cn(
              "flex w-full items-center gap-3 rounded-xl px-3 py-2.5",
              "text-sm text-muted-foreground",
              "transition-all duration-200 hover:bg-muted hover:text-foreground",
              isCollapsed && "justify-center"
            )}
            aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {isCollapsed ? (
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            ) : (
              <>
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                <span className="text-sm">Collapse</span>
              </>
            )}
          </button>
        </div>
      </motion.aside>
    </>
  );
}
