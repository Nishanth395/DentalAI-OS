"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Menu, X, Zap } from "lucide-react";
import { cn } from "@/lib/utils";
import { NAV_LINKS, APP_NAME, SMOOTH_TRANSITION } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { ThemeSwitch } from "@/components/shared/ThemeSwitch";
import { NotificationBell } from "@/components/navbar/NotificationBell";
import { ProfileDropdown } from "@/components/navbar/ProfileDropdown";
import type { NavItem } from "@/types";

interface NavbarProps {
  showAuth?: boolean;
  isLoggedIn?: boolean;
}

export function Navbar({ showAuth = true, isLoggedIn = false }: NavbarProps) {
  const pathname = usePathname();
  const [isMobileOpen, setIsMobileOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const [activeDropdown, setActiveDropdown] = React.useState<string | null>(null);
  const dropdownRef = React.useRef<HTMLDivElement>(null);

  // Track scroll for background blur
  React.useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  React.useEffect(() => {
    setIsMobileOpen(false);
    setActiveDropdown(null);
  }, [pathname]);

  // Close dropdown on outside click
  React.useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Lock body scroll when mobile menu open
  React.useEffect(() => {
    document.body.style.overflow = isMobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isMobileOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-smooth",
          scrolled
            ? "glass border-b border-white/20 dark:border-white/[0.06] shadow-glass"
            : "bg-transparent"
        )}
        style={{ height: "var(--navbar-height)" }}
      >
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* ---- Logo ---- */}
          <Link
            href="/"
            className="flex items-center gap-2.5 shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-lg"
            aria-label={`${APP_NAME} — Home`}
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-primary shadow-glow-primary">
              <Zap className="h-4 w-4 text-white" aria-hidden="true" />
            </div>
            <span className="text-lg font-bold tracking-tight text-foreground">
              Dental<span className="gradient-text">AI</span>
              <span className="text-muted-foreground font-medium"> OS</span>
            </span>
          </Link>

          {/* ---- Desktop Nav ---- */}
          <nav
            className="hidden lg:flex items-center gap-1"
            aria-label="Main navigation"
            ref={dropdownRef}
          >
            {NAV_LINKS.map((item) => (
              <NavLinkItem
                key={item.href}
                item={item}
                isActive={isActive(item.href)}
                activeDropdown={activeDropdown}
                setActiveDropdown={setActiveDropdown}
              />
            ))}
          </nav>

          {/* ---- Right Actions ---- */}
          <div className="flex items-center gap-2">
            <ThemeSwitch />

            {isLoggedIn ? (
              <>
                <NotificationBell />
                <ProfileDropdown />
              </>
            ) : showAuth ? (
              <div className="hidden sm:flex items-center gap-2">
                <Button variant="ghost" size="sm" asChild>
                  <Link href="/login">Log in</Link>
                </Button>
                <Button variant="gradient" size="sm" asChild>
                  <Link href="/register">Book Appointment</Link>
                </Button>
              </div>
            ) : null}

            {/* Mobile hamburger */}
            <button
              className={cn(
                "flex lg:hidden items-center justify-center h-9 w-9 rounded-xl",
                "border border-border bg-background transition-all duration-200",
                "hover:bg-muted focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              )}
              onClick={() => setIsMobileOpen((v) => !v)}
              aria-label={isMobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMobileOpen}
              aria-controls="mobile-menu"
            >
              <AnimatePresence mode="wait" initial={false}>
                {isMobileOpen ? (
                  <motion.div
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.15 }}
                  >
                    <X className="h-4 w-4" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.15 }}
                  >
                    <Menu className="h-4 w-4" />
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>
      </header>

      {/* ---- Mobile Menu ---- */}
      <AnimatePresence>
        {isMobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setIsMobileOpen(false)}
              aria-hidden="true"
            />

            {/* Slide-in panel */}
            <motion.div
              id="mobile-menu"
              className="fixed top-[var(--navbar-height)] left-0 right-0 z-40 glass border-b border-white/20 dark:border-white/[0.06] lg:hidden"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ ...SMOOTH_TRANSITION, duration: 0.25 }}
            >
              <nav
                className="mx-auto max-w-7xl px-4 py-6 flex flex-col gap-1"
                aria-label="Mobile navigation"
              >
                {NAV_LINKS.map((item, i) => (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.04, duration: 0.25 }}
                  >
                    <Link
                      href={item.href}
                      className={cn(
                        "flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium",
                        "transition-all duration-200",
                        isActive(item.href)
                          ? "bg-primary/10 text-primary"
                          : "text-foreground hover:bg-muted"
                      )}
                      aria-current={isActive(item.href) ? "page" : undefined}
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                ))}

                {/* Auth buttons on mobile */}
                {showAuth && !isLoggedIn && (
                  <div className="mt-4 pt-4 border-t border-border flex flex-col gap-2">
                    <Button variant="outline" size="md" asChild className="w-full">
                      <Link href="/login">Log in</Link>
                    </Button>
                    <Button variant="gradient" size="md" asChild className="w-full">
                      <Link href="/register">Book Appointment</Link>
                    </Button>
                  </div>
                )}
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Spacer to prevent content from going under fixed navbar */}
      <div style={{ height: "var(--navbar-height)" }} aria-hidden="true" />
    </>
  );
}

// ---- Desktop Nav Link Item ----
interface NavLinkItemProps {
  item: NavItem;
  isActive: boolean;
  activeDropdown: string | null;
  setActiveDropdown: (key: string | null) => void;
}

function NavLinkItem({ item, isActive, activeDropdown, setActiveDropdown }: NavLinkItemProps) {
  const hasChildren = item.children && item.children.length > 0;
  const isDropdownOpen = activeDropdown === item.href;

  if (hasChildren) {
    return (
      <div className="relative">
        <button
          className={cn(
            "flex items-center gap-1 rounded-xl px-3 py-2 text-sm font-medium",
            "transition-all duration-200",
            isActive || isDropdownOpen
              ? "text-primary bg-primary/8"
              : "text-foreground/80 hover:text-foreground hover:bg-muted"
          )}
          onClick={() => setActiveDropdown(isDropdownOpen ? null : item.href)}
          aria-expanded={isDropdownOpen}
          aria-haspopup="true"
        >
          {item.label}
          <ChevronDown
            className={cn(
              "h-3.5 w-3.5 transition-transform duration-200",
              isDropdownOpen && "rotate-180"
            )}
            aria-hidden="true"
          />
        </button>

        <AnimatePresence>
          {isDropdownOpen && (
            <motion.div
              className={cn(
                "absolute top-full left-1/2 -translate-x-1/2 mt-2 w-64",
                "glass rounded-2xl border border-white/30 dark:border-white/10 shadow-glass-md",
                "overflow-hidden"
              )}
              initial={{ opacity: 0, y: -8, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.96 }}
              transition={{ duration: 0.18, ease: [0.4, 0, 0.2, 1] }}
            >
              <div className="p-2 flex flex-col gap-0.5">
                {item.children!.map((child) => (
                  <Link
                    key={child.href}
                    href={child.href}
                    className={cn(
                      "flex flex-col gap-0.5 rounded-xl px-3 py-2.5",
                      "transition-all duration-150 hover:bg-muted"
                    )}
                    onClick={() => setActiveDropdown(null)}
                  >
                    <span className="text-sm font-medium text-foreground">
                      {child.label}
                    </span>
                    {child.description && (
                      <span className="text-xs text-muted-foreground leading-tight">
                        {child.description}
                      </span>
                    )}
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  return (
    <Link
      href={item.href}
      className={cn(
        "flex items-center rounded-xl px-3 py-2 text-sm font-medium",
        "transition-all duration-200",
        isActive
          ? "text-primary bg-primary/8"
          : "text-foreground/80 hover:text-foreground hover:bg-muted"
      )}
      aria-current={isActive ? "page" : undefined}
    >
      {item.label}
    </Link>
  );
}
