"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { User as UserIcon, Settings, LayoutDashboard, LogOut, ChevronDown } from "lucide-react";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { cn, getInitials } from "@/lib/utils";
import { useAuth } from "@/hooks/useAuth";

export function ProfileDropdown() {
  const { user, logout } = useAuth();
  const router = useRouter();

  // If no user is logged in, show a simple fallback loader
  if (!user) {
    return (
      <div className="h-9 w-9 animate-pulse rounded-xl bg-muted" />
    );
  }

  const menuItems = [
    {
      label: "Dashboard",
      icon: LayoutDashboard,
      href: "/dashboard",
    },
    {
      label: "Profile",
      icon: UserIcon,
      href: "/dashboard/profile",
    },
    {
      label: "Settings",
      icon: Settings,
      href: "/dashboard/settings",
    },
  ];

  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        <button
          className={cn(
            "flex items-center gap-2 rounded-xl px-2 py-1.5",
            "border border-border bg-background",
            "transition-all duration-200 hover:bg-muted hover:border-primary/30",
            "focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          )}
          aria-label="Open profile menu"
        >
          {/* Avatar */}
          <div
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-gradient-primary text-white text-xs font-bold"
            aria-hidden="true"
          >
            {user.avatar ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={user.avatar}
                alt={user.name}
                className="h-full w-full rounded-lg object-cover"
              />
            ) : (
              getInitials(user.name)
            )}
          </div>

          {/* Name — hidden on small screens */}
          <div className="hidden sm:flex flex-col items-start min-w-0">
            <span className="text-xs font-semibold text-foreground leading-tight truncate max-w-[120px]">
              {user.name}
            </span>
            <span className="text-[10px] text-muted-foreground leading-tight">
              {user.role}
            </span>
          </div>

          <ChevronDown className="h-3.5 w-3.5 text-muted-foreground hidden sm:block shrink-0" aria-hidden="true" />
        </button>
      </DropdownMenu.Trigger>

      <DropdownMenu.Portal>
        <DropdownMenu.Content
          align="end"
          sideOffset={8}
          className={cn(
            "z-50 w-56 rounded-2xl border border-border bg-card shadow-glass-md",
            "animate-fade-down overflow-hidden"
          )}
        >
          {/* User info header */}
          <div className="px-4 py-3 border-b border-border">
            <p className="text-sm font-semibold text-foreground leading-tight">
              {user.name}
            </p>
            <p className="text-xs text-muted-foreground mt-0.5">{user.email}</p>
          </div>

          {/* Menu items */}
          <div className="p-1.5 flex flex-col gap-0.5">
            {menuItems.map(({ label, icon: Icon, href }) => (
              <DropdownMenu.Item key={href} asChild>
                <Link
                  href={href}
                  className={cn(
                    "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-foreground",
                    "transition-colors duration-150 hover:bg-muted cursor-pointer",
                    "focus:outline-none focus:bg-muted"
                  )}
                >
                  <Icon className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                  {label}
                </Link>
              </DropdownMenu.Item>
            ))}
          </div>

          {/* Sign out */}
          <div className="p-1.5 pt-0 border-t border-border mt-1">
            <DropdownMenu.Item asChild>
              <button
                className={cn(
                  "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm",
                  "text-red-600 dark:text-red-400",
                  "transition-colors duration-150 hover:bg-red-50 dark:hover:bg-red-950/50 cursor-pointer",
                  "focus:outline-none focus:bg-red-50 dark:focus:bg-red-950/50"
                )}
                onClick={() => logout()}
              >
                <LogOut className="h-4 w-4" aria-hidden="true" />
                Sign out
              </button>
            </DropdownMenu.Item>
          </div>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}
