"use client";

import { Menu, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { useSidebar } from "@/contexts/SidebarContext";
import { ThemeSwitch } from "@/components/shared/ThemeSwitch";
import { NotificationBell } from "@/components/navbar/NotificationBell";
import { ProfileDropdown } from "@/components/navbar/ProfileDropdown";
import { SearchBar } from "@/components/shared/SearchBar";

interface DashboardTopbarProps {
  title?: string;
}

export function DashboardTopbar({ title }: DashboardTopbarProps) {
  const { toggle } = useSidebar();

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-30",
        "flex items-center justify-between gap-4 px-4 md:px-6",
        "border-b border-border bg-card/80 backdrop-blur-xl",
      )}
      style={{ height: "var(--topbar-height)" }}
      aria-label="Dashboard topbar"
    >
      {/* Left: hamburger + title */}
      <div className="flex items-center gap-3">
        <button
          onClick={toggle}
          className={cn(
            "flex h-8 w-8 items-center justify-center rounded-lg",
            "border border-border bg-background text-muted-foreground",
            "transition-all duration-200 hover:bg-muted hover:text-foreground",
            "focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          )}
          aria-label="Toggle sidebar"
        >
          <Menu className="h-4 w-4" aria-hidden="true" />
        </button>

        {title && (
          <h1 className="text-sm font-semibold text-foreground hidden sm:block">
            {title}
          </h1>
        )}
      </div>

      {/* Center: search */}
      <div className="flex-1 max-w-md hidden md:block">
        <SearchBar placeholder="Search patients, appointments…" size="sm" />
      </div>

      {/* Right: actions */}
      <div className="flex items-center gap-2">
        <ThemeSwitch />
        <NotificationBell />
        <ProfileDropdown />
      </div>
    </header>
  );
}
