"use client";

import { cn } from "@/lib/utils";
import { Sidebar } from "@/components/sidebar/Sidebar";
import { DashboardTopbar } from "@/components/dashboard/DashboardTopbar";
import { useSidebar } from "@/contexts/SidebarContext";

interface DashboardLayoutProps {
  children: React.ReactNode;
  title?: string;
}

export function DashboardLayout({ children, title }: DashboardLayoutProps) {
  const { isOpen, isCollapsed } = useSidebar();

  return (
    <div className="min-h-dvh bg-surface">
      {/* Fixed topbar */}
      <DashboardTopbar title={title} />

      {/* Sidebar */}
      <Sidebar />

      {/* Main content — offset by sidebar width */}
      <main
        className={cn(
          "min-h-dvh pt-[var(--topbar-height)] transition-all duration-300 ease-smooth",
          isOpen && !isCollapsed && "lg:pl-[var(--sidebar-width)]",
          isOpen && isCollapsed && "lg:pl-[var(--sidebar-collapsed-width)]"
        )}
        id="main-content"
        tabIndex={-1}
      >
        <div className="p-4 md:p-6 lg:p-8 max-w-[1600px] mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
