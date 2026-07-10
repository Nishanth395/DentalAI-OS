"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { Sun, Moon, Monitor } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

interface ThemeSwitchProps {
  className?: string;
  variant?: "icon" | "toggle" | "segmented";
}

export function ThemeSwitch({ className, variant = "icon" }: ThemeSwitchProps) {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className={cn("h-9 w-9 rounded-xl border border-border bg-background shrink-0", className)} aria-hidden="true" />
    );
  }

  if (variant === "segmented") {
    const options = [
      { value: "light", icon: Sun, label: "Light" },
      { value: "system", icon: Monitor, label: "System" },
      { value: "dark", icon: Moon, label: "Dark" },
    ];

    return (
      <div
        className={cn(
          "flex items-center gap-0.5 rounded-xl border border-border bg-muted p-1",
          className
        )}
        role="radiogroup"
        aria-label="Theme selector"
      >
        {options.map(({ value, icon: Icon, label }) => (
          <button
            key={value}
            role="radio"
            aria-checked={theme === value}
            aria-label={`${label} mode`}
            onClick={() => setTheme(value)}
            className={cn(
              "relative flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium",
              "transition-all duration-200 ease-smooth",
              theme === value
                ? "bg-background text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <Icon className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">{label}</span>
          </button>
        ))}
      </div>
    );
  }

  // Icon toggle variant (light ↔ dark)
  const isDark = resolvedTheme === "dark";

  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className={cn(
        "relative h-9 w-9 rounded-xl border border-border bg-background",
        "flex items-center justify-center",
        "transition-all duration-200 hover:bg-muted hover:border-primary/30",
        "focus:outline-none focus:ring-2 focus:ring-ring",
        className
      )}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
    >
      <AnimatePresence mode="wait" initial={false}>
        {isDark ? (
          <motion.div
            key="sun"
            initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
            animate={{ rotate: 0, opacity: 1, scale: 1 }}
            exit={{ rotate: 90, opacity: 0, scale: 0.5 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
          >
            <Sun className="h-4 w-4 text-amber-500" aria-hidden="true" />
          </motion.div>
        ) : (
          <motion.div
            key="moon"
            initial={{ rotate: 90, opacity: 0, scale: 0.5 }}
            animate={{ rotate: 0, opacity: 1, scale: 1 }}
            exit={{ rotate: -90, opacity: 0, scale: 0.5 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
          >
            <Moon className="h-4 w-4 text-blue-600" aria-hidden="true" />
          </motion.div>
        )}
      </AnimatePresence>
    </button>
  );
}
