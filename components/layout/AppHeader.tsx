"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  Search,
  Bell,
  ChevronDown,
  Sun,
  Moon,
  Monitor,
  CheckCheck,
  User,
  Settings,
  LayoutDashboard,
  LogOut,
  Sparkles,
  X,
  Calendar,
  Clock,
} from "lucide-react";
import { useTheme } from "next-themes";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { cn } from "@/lib/utils";
import { useSidebar } from "@/contexts/SidebarContext";

// ─── Live Clock ──────────────────────────────────────────────────────────────
function LiveClock() {
  const [now, setNow] = React.useState<Date | null>(null);

  React.useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  if (!now) return null;

  const timeStr = now.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
  const dateStr = now.toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });

  return (
    <div className="hidden lg:flex flex-col items-end leading-none">
      <span className="text-xs font-semibold text-slate-700 dark:text-slate-200 tabular-nums">
        {timeStr}
      </span>
      <span className="text-[10px] text-slate-400 dark:text-slate-500 mt-0.5">
        {dateStr}
      </span>
    </div>
  );
}

// ─── Theme Switch ────────────────────────────────────────────────────────────
function ThemeSwitch() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => setMounted(true), []);
  if (!mounted) return <div className="h-8 w-8 rounded-lg bg-slate-100 dark:bg-white/5 animate-pulse" />;

  const themes = [
    { value: "light", icon: Sun, label: "Light" },
    { value: "dark", icon: Moon, label: "Dark" },
    { value: "system", icon: Monitor, label: "System" },
  ] as const;

  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        <button
          className={cn(
            "flex h-8 w-8 items-center justify-center rounded-lg",
            "border border-slate-200 dark:border-white/10",
            "bg-white dark:bg-white/[0.04]",
            "text-slate-500 dark:text-slate-400",
            "transition-all duration-200 hover:bg-slate-50 dark:hover:bg-white/[0.08] hover:text-slate-700 dark:hover:text-slate-200",
            "focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500/60"
          )}
          aria-label="Toggle theme"
        >
          {theme === "dark" ? (
            <Moon className="h-4 w-4" />
          ) : theme === "light" ? (
            <Sun className="h-4 w-4" />
          ) : (
            <Monitor className="h-4 w-4" />
          )}
        </button>
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content
          align="end"
          sideOffset={8}
          className={cn(
            "z-50 min-w-[140px] rounded-xl border border-slate-200 dark:border-white/10",
            "bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl",
            "shadow-xl shadow-black/10 p-1",
            "animate-fade-down"
          )}
        >
          {themes.map(({ value, icon: Icon, label }) => (
            <DropdownMenu.Item
              key={value}
              onClick={() => setTheme(value)}
              className={cn(
                "flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium cursor-pointer",
                "transition-colors duration-150 focus:outline-none",
                theme === value
                  ? "bg-teal-50 dark:bg-teal-500/10 text-teal-700 dark:text-teal-300"
                  : "text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-white/[0.05] hover:text-slate-900 dark:hover:text-slate-100"
              )}
            >
              <Icon className="h-3.5 w-3.5" />
              {label}
              {theme === value && (
                <span className="ml-auto h-1.5 w-1.5 rounded-full bg-teal-500" />
              )}
            </DropdownMenu.Item>
          ))}
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}

// ─── Notification Bell ───────────────────────────────────────────────────────
interface Notification {
  id: string;
  type: "info" | "success" | "warning" | "error";
  title: string;
  message: string;
  time: string;
  isRead: boolean;
}

const MOCK_NOTIFICATIONS: Notification[] = [
  { id: "1", type: "info", title: "New appointment booked", message: "Priya Sharma booked a checkup for tomorrow at 10:00 AM.", time: "5m ago", isRead: false },
  { id: "2", type: "success", title: "Payment received", message: "₹3,500 received from Rahul Mehta for root canal treatment.", time: "32m ago", isRead: false },
  { id: "3", type: "warning", title: "Appointment reminder", message: "Dr. Ananya has 3 appointments starting in 1 hour.", time: "1h ago", isRead: true },
  { id: "4", type: "info", title: "New patient registered", message: "Kavitha Reddy has completed registration and verification.", time: "2h ago", isRead: true },
];

const notifColors: Record<string, string> = {
  info: "bg-blue-500",
  success: "bg-emerald-500",
  warning: "bg-amber-500",
  error: "bg-red-500",
};

function NotificationBell() {
  const [notifications, setNotifications] = React.useState(MOCK_NOTIFICATIONS);
  const unread = notifications.filter((n) => !n.isRead).length;

  const markAll = () => setNotifications((p) => p.map((n) => ({ ...n, isRead: true })));
  const markOne = (id: string) =>
    setNotifications((p) => p.map((n) => (n.id === id ? { ...n, isRead: true } : n)));

  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        <button
          className={cn(
            "relative flex h-8 w-8 items-center justify-center rounded-lg",
            "border border-slate-200 dark:border-white/10",
            "bg-white dark:bg-white/[0.04]",
            "text-slate-500 dark:text-slate-400",
            "transition-all duration-200 hover:bg-slate-50 dark:hover:bg-white/[0.08] hover:text-slate-700 dark:hover:text-slate-200",
            "focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500/60"
          )}
          aria-label={`Notifications${unread > 0 ? ` (${unread} unread)` : ""}`}
        >
          <Bell className="h-4 w-4" />
          <AnimatePresence>
            {unread > 0 && (
              <motion.span
                key="badge"
                className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-teal-500 text-[9px] font-bold text-white"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
                transition={{ type: "spring", stiffness: 500, damping: 25 }}
              >
                {unread > 9 ? "9+" : unread}
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </DropdownMenu.Trigger>

      <DropdownMenu.Portal>
        <DropdownMenu.Content
          align="end"
          sideOffset={8}
          className={cn(
            "z-50 w-80 rounded-2xl border border-slate-200 dark:border-white/10",
            "bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl",
            "shadow-xl shadow-black/10",
            "animate-fade-down overflow-hidden"
          )}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100 dark:border-white/[0.06]">
            <div className="flex items-center gap-2">
              <Bell className="h-4 w-4 text-slate-400" />
              <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-100">Notifications</h3>
              {unread > 0 && (
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-teal-500/15 text-teal-600 dark:text-teal-400">
                  {unread} new
                </span>
              )}
            </div>
            {unread > 0 && (
              <button
                onClick={markAll}
                className="flex items-center gap-1 text-xs text-teal-600 dark:text-teal-400 hover:text-teal-700 dark:hover:text-teal-300 font-medium transition-colors"
              >
                <CheckCheck className="h-3.5 w-3.5" />
                Mark all read
              </button>
            )}
          </div>

          {/* List */}
          <div className="divide-y divide-slate-100 dark:divide-white/[0.04] max-h-[360px] overflow-y-auto no-scrollbar">
            {notifications.map((n) => (
              <button
                key={n.id}
                className={cn(
                  "flex items-start gap-3 w-full px-4 py-3 text-left",
                  "transition-colors duration-150 hover:bg-slate-50 dark:hover:bg-white/[0.03]",
                  !n.isRead && "bg-teal-50/50 dark:bg-teal-500/[0.04]"
                )}
                onClick={() => markOne(n.id)}
              >
                <span
                  className={cn("mt-1.5 h-2 w-2 shrink-0 rounded-full", notifColors[n.type])}
                  aria-hidden="true"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <p className={cn("text-sm text-slate-800 dark:text-slate-100 leading-tight", !n.isRead && "font-semibold")}>
                      {n.title}
                    </p>
                    {!n.isRead && (
                      <span className="h-1.5 w-1.5 rounded-full bg-teal-500 shrink-0 mt-1" />
                    )}
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 leading-relaxed line-clamp-2">
                    {n.message}
                  </p>
                  <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-1">{n.time}</p>
                </div>
              </button>
            ))}
          </div>

          {/* Footer */}
          <div className="px-4 py-2.5 border-t border-slate-100 dark:border-white/[0.06]">
            <button className="w-full text-center text-xs font-medium text-teal-600 dark:text-teal-400 hover:text-teal-700 dark:hover:text-teal-300 transition-colors">
              View all notifications →
            </button>
          </div>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}

// ─── Profile Dropdown ────────────────────────────────────────────────────────
const MOCK_USER = {
  name: "Dr. Ananya Sharma",
  email: "ananya@smilecare.in",
  role: "Admin",
  clinic: "SmileCare Dental Clinic",
  initials: "AS",
};

function ProfileDropdown() {
  const menuItems = [
    { label: "Dashboard", icon: LayoutDashboard, href: "/dashboard" },
    { label: "Profile", icon: User, href: "/dashboard/profile" },
    { label: "Settings", icon: Settings, href: "/dashboard/settings" },
  ];

  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        <button
          className={cn(
            "flex items-center gap-2 rounded-xl px-2.5 py-1.5",
            "border border-slate-200 dark:border-white/10",
            "bg-white dark:bg-white/[0.04]",
            "transition-all duration-200 hover:bg-slate-50 dark:hover:bg-white/[0.08] hover:border-slate-300 dark:hover:border-white/20",
            "focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500/60"
          )}
          aria-label="Open profile menu"
        >
          <div
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-teal-400 to-teal-600 text-white text-xs font-bold shadow-sm"
            aria-hidden="true"
          >
            {MOCK_USER.initials}
          </div>
          <div className="hidden sm:flex flex-col items-start min-w-0">
            <span className="text-xs font-semibold text-slate-800 dark:text-slate-100 leading-tight truncate max-w-[110px]">
              {MOCK_USER.name}
            </span>
            <span className="text-[10px] text-slate-400 dark:text-slate-500 leading-tight">
              {MOCK_USER.role}
            </span>
          </div>
          <ChevronDown className="h-3.5 w-3.5 text-slate-400 hidden sm:block shrink-0" />
        </button>
      </DropdownMenu.Trigger>

      <DropdownMenu.Portal>
        <DropdownMenu.Content
          align="end"
          sideOffset={8}
          className={cn(
            "z-50 w-56 rounded-2xl border border-slate-200 dark:border-white/10",
            "bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl",
            "shadow-xl shadow-black/10",
            "animate-fade-down overflow-hidden"
          )}
        >
          {/* User info */}
          <div className="px-4 py-3 border-b border-slate-100 dark:border-white/[0.06]">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-teal-400 to-teal-600 text-white text-sm font-bold">
                {MOCK_USER.initials}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-100 leading-tight truncate">
                  {MOCK_USER.name}
                </p>
                <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-0.5 truncate">
                  {MOCK_USER.email}
                </p>
              </div>
            </div>
            <div className="mt-2 flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[10px] text-slate-400 dark:text-slate-500">
                {MOCK_USER.clinic}
              </span>
            </div>
          </div>

          {/* Menu items */}
          <div className="p-1.5 flex flex-col gap-0.5">
            {menuItems.map(({ label, icon: Icon, href }) => (
              <DropdownMenu.Item key={href} asChild>
                <a
                  href={href}
                  className={cn(
                    "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-slate-600 dark:text-slate-400",
                    "transition-colors duration-150 hover:bg-slate-50 dark:hover:bg-white/[0.05] hover:text-slate-900 dark:hover:text-slate-100",
                    "focus:outline-none focus:bg-slate-50 dark:focus:bg-white/[0.05] cursor-pointer"
                  )}
                >
                  <Icon className="h-4 w-4 text-slate-400 dark:text-slate-500" />
                  {label}
                </a>
              </DropdownMenu.Item>
            ))}
          </div>

          {/* Sign out */}
          <div className="p-1.5 pt-0 border-t border-slate-100 dark:border-white/[0.06] mt-1">
            <DropdownMenu.Item asChild>
              <button
                className={cn(
                  "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm",
                  "text-red-600 dark:text-red-400",
                  "transition-colors duration-150 hover:bg-red-50 dark:hover:bg-red-950/50",
                  "focus:outline-none focus:bg-red-50 dark:focus:bg-red-950/50 cursor-pointer"
                )}
              >
                <LogOut className="h-4 w-4" />
                Sign out
              </button>
            </DropdownMenu.Item>
          </div>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}

// ─── Global Search ───────────────────────────────────────────────────────────
function GlobalSearch() {
  const [isOpen, setIsOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const inputRef = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setIsOpen(true);
        setTimeout(() => inputRef.current?.focus(), 50);
      }
      if (e.key === "Escape") {
        setIsOpen(false);
        setQuery("");
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  const suggestions = [
    { label: "Patients", icon: "👥", hint: "Search all patients" },
    { label: "Appointments", icon: "📅", hint: "View today's schedule" },
    { label: "Billing", icon: "💳", hint: "Manage invoices" },
    { label: "AI Assistant", icon: "🤖", hint: "Ask DentalAI anything" },
  ];

  return (
    <>
      {/* Trigger button */}
      <button
        onClick={() => { setIsOpen(true); setTimeout(() => inputRef.current?.focus(), 50); }}
        className={cn(
          "flex items-center gap-2.5 rounded-xl px-3 py-2",
          "border border-slate-200 dark:border-white/10",
          "bg-slate-50 dark:bg-white/[0.03]",
          "text-slate-400 dark:text-slate-500",
          "transition-all duration-200 hover:bg-white dark:hover:bg-white/[0.06] hover:border-slate-300 dark:hover:border-white/20",
          "focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500/60",
          "w-full max-w-[280px] md:max-w-xs"
        )}
        aria-label="Open global search (Ctrl+K)"
      >
        <Search className="h-3.5 w-3.5 shrink-0" />
        <span className="text-sm flex-1 text-left truncate">Search patients, appointments…</span>
        <kbd className="hidden sm:flex items-center gap-0.5 text-[10px] font-mono bg-slate-200/80 dark:bg-white/10 text-slate-400 dark:text-slate-500 px-1.5 py-0.5 rounded-md shrink-0">
          <span>⌘K</span>
        </kbd>
      </button>

      {/* Modal overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              key="search-backdrop"
              className="fixed inset-0 z-[100] bg-black/40 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              onClick={() => { setIsOpen(false); setQuery(""); }}
            />
            <motion.div
              key="search-modal"
              className="fixed top-[15vh] left-1/2 -translate-x-1/2 z-[101] w-full max-w-lg px-4"
              initial={{ opacity: 0, y: -16, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.97 }}
              transition={{ type: "spring", stiffness: 500, damping: 35 }}
            >
              <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white/98 dark:bg-slate-900/98 backdrop-blur-2xl shadow-2xl overflow-hidden">
                {/* Input row */}
                <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-100 dark:border-white/[0.06]">
                  <Search className="h-4 w-4 text-slate-400 shrink-0" />
                  <input
                    ref={inputRef}
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search patients, appointments, records…"
                    className="flex-1 bg-transparent text-sm text-slate-800 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none"
                    autoComplete="off"
                  />
                  {query && (
                    <button
                      onClick={() => setQuery("")}
                      className="text-slate-400 hover:text-slate-600 transition-colors"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                  <kbd className="text-[10px] font-mono bg-slate-100 dark:bg-white/10 text-slate-400 px-1.5 py-0.5 rounded-md">
                    Esc
                  </kbd>
                </div>

                {/* Suggestions */}
                <div className="p-2">
                  <p className="px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-slate-400 dark:text-slate-600">
                    Quick navigation
                  </p>
                  {suggestions.map((s) => (
                    <button
                      key={s.label}
                      className="flex items-center gap-3 w-full rounded-xl px-3 py-2.5 text-sm text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-white/[0.05] hover:text-slate-900 dark:hover:text-slate-100 transition-colors"
                      onClick={() => setIsOpen(false)}
                    >
                      <span className="text-base">{s.icon}</span>
                      <span className="font-medium">{s.label}</span>
                      <span className="ml-auto text-xs text-slate-400 dark:text-slate-500">{s.hint}</span>
                    </button>
                  ))}
                </div>

                <div className="px-4 py-2.5 border-t border-slate-100 dark:border-white/[0.06] flex items-center gap-4 text-[10px] text-slate-400">
                  <span className="flex items-center gap-1.5">
                    <kbd className="bg-slate-100 dark:bg-white/10 px-1 py-0.5 rounded text-[10px] font-mono">↑↓</kbd>
                    Navigate
                  </span>
                  <span className="flex items-center gap-1.5">
                    <kbd className="bg-slate-100 dark:bg-white/10 px-1 py-0.5 rounded text-[10px] font-mono">↵</kbd>
                    Select
                  </span>
                  <span className="flex items-center gap-1.5">
                    <kbd className="bg-slate-100 dark:bg-white/10 px-1 py-0.5 rounded text-[10px] font-mono">Esc</kbd>
                    Close
                  </span>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

// ─── Main Header ─────────────────────────────────────────────────────────────
export function AppHeader() {
  const { toggle } = useSidebar();

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-30",
        "flex items-center justify-between gap-3 px-4 md:px-5",
        "border-b border-slate-200/70 dark:border-white/[0.06]",
        "bg-white/80 dark:bg-slate-950/80 backdrop-blur-2xl",
        "shadow-[0_1px_0_0_rgba(0,0,0,0.04)]"
      )}
      style={{ height: "var(--topbar-height)" }}
      aria-label="Application header"
    >
      {/* ── Left: hamburger + branding ─────────────────────────────── */}
      <div className="flex items-center gap-3 shrink-0">
        <button
          onClick={toggle}
          className={cn(
            "flex h-8 w-8 items-center justify-center rounded-lg",
            "border border-slate-200 dark:border-white/10",
            "bg-white dark:bg-white/[0.04]",
            "text-slate-500 dark:text-slate-400",
            "transition-all duration-200 hover:bg-slate-50 dark:hover:bg-white/[0.08] hover:text-slate-700 dark:hover:text-slate-200",
            "focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500/60"
          )}
          aria-label="Toggle sidebar"
        >
          <Menu className="h-4 w-4" />
        </button>

        {/* Clinic name pill */}
        <div className="hidden md:flex items-center gap-2 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.04] px-3 py-1.5">
          <div className="flex h-5 w-5 items-center justify-center rounded-md bg-gradient-to-br from-teal-400 to-teal-600">
            <Sparkles className="h-2.5 w-2.5 text-white" />
          </div>
          <span className="text-xs font-semibold text-slate-700 dark:text-slate-200 truncate max-w-[160px]">
            SmileCare Dental Clinic
          </span>
          <span className="hidden lg:flex items-center gap-1 text-[10px] font-medium bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 px-1.5 py-0.5 rounded-full">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Live
          </span>
        </div>
      </div>

      {/* ── Center: Global search ───────────────────────────────────── */}
      <div className="flex-1 flex justify-center max-w-md mx-4">
        <GlobalSearch />
      </div>

      {/* ── Right: actions ─────────────────────────────────────────── */}
      <div className="flex items-center gap-2 shrink-0">
        <LiveClock />

        {/* Separator */}
        <div className="hidden lg:block h-6 w-px bg-slate-200 dark:bg-white/[0.08] mx-1" />

        <ThemeSwitch />
        <NotificationBell />

        {/* Separator */}
        <div className="h-6 w-px bg-slate-200 dark:bg-white/[0.08] mx-1" />

        <ProfileDropdown />
      </div>
    </header>
  );
}
