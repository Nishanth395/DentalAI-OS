"use client";

import { cn } from "@/lib/utils";
import { AppSidebar } from "@/components/layout/AppSidebar";
import { AppHeader } from "@/components/layout/AppHeader";
import { useSidebar } from "@/contexts/SidebarContext";

interface DashboardShellProps {
  children: React.ReactNode;
}

export function DashboardShell({ children }: DashboardShellProps) {
  const { isOpen, isCollapsed } = useSidebar();

  return (
    <div className="min-h-dvh bg-slate-50 dark:bg-slate-950 mesh-gradient">
      {/* Fixed top header */}
      <AppHeader />

      {/* Floating glassmorphism sidebar */}
      <AppSidebar />

      {/* Main content — shifts right based on sidebar state */}
      <main
        className={cn(
          "min-h-dvh pt-[var(--topbar-height)]",
          "transition-[padding-left] duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]",
          isOpen && !isCollapsed && "lg:pl-[var(--sidebar-width)]",
          isOpen && isCollapsed && "lg:pl-[var(--sidebar-collapsed-width)]"
        )}
        id="main-content"
        tabIndex={-1}
      >
        {children}
      </main>
    </div>
  );
}
