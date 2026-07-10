"use client";

import * as React from "react";
import { Search, X, Command } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

interface SearchBarProps {
  value?: string;
  onChange?: (value: string) => void;
  onClear?: () => void;
  placeholder?: string;
  className?: string;
  showShortcut?: boolean;
  autoFocus?: boolean;
  size?: "sm" | "md" | "lg";
  id?: string;
}

export function SearchBar({
  value = "",
  onChange,
  onClear,
  placeholder = "Search…",
  className,
  showShortcut = true,
  autoFocus = false,
  size = "md",
  id,
}: SearchBarProps) {
  const inputRef = React.useRef<HTMLInputElement>(null);
  const inputId = id ?? React.useId();

  // Cmd/Ctrl + K focuses the search bar
  React.useEffect(() => {
    if (!showShortcut) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [showShortcut]);

  const sizeClasses = {
    sm: "h-8 text-sm",
    md: "h-10 text-sm",
    lg: "h-12 text-base",
  };

  const iconSizeClasses = {
    sm: "h-3.5 w-3.5",
    md: "h-4 w-4",
    lg: "h-5 w-5",
  };

  return (
    <div className={cn("relative group", className)}>
      <label htmlFor={inputId} className="sr-only">
        Search
      </label>

      {/* Search icon */}
      <Search
        className={cn(
          "absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground",
          "transition-colors duration-200 group-focus-within:text-primary",
          iconSizeClasses[size]
        )}
        aria-hidden="true"
      />

      <input
        ref={inputRef}
        id={inputId}
        type="search"
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        placeholder={placeholder}
        autoFocus={autoFocus}
        className={cn(
          "w-full rounded-xl border border-input bg-background",
          "pl-9 pr-4 py-2 text-foreground placeholder:text-muted-foreground",
          "transition-all duration-200 ease-smooth",
          "focus:outline-none focus:ring-2 focus:ring-ring focus:border-primary/50",
          "disabled:cursor-not-allowed disabled:opacity-50",
          showShortcut && "pr-20",
          value && "pr-10",
          sizeClasses[size]
        )}
        role="searchbox"
        aria-label={placeholder}
      />

      {/* Clear button */}
      <AnimatePresence>
        {value && (
          <motion.button
            className={cn(
              "absolute right-3 top-1/2 -translate-y-1/2",
              "rounded-md p-0.5 text-muted-foreground",
              "transition-colors duration-200 hover:text-foreground",
              "focus:outline-none focus:ring-2 focus:ring-ring"
            )}
            onClick={() => {
              onChange?.("");
              onClear?.();
              inputRef.current?.focus();
            }}
            aria-label="Clear search"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.15 }}
          >
            <X className={cn(iconSizeClasses[size])} />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Keyboard shortcut badge */}
      {showShortcut && !value && (
        <div
          className="absolute right-3 top-1/2 -translate-y-1/2 hidden sm:flex items-center gap-0.5 pointer-events-none"
          aria-hidden="true"
        >
          <kbd className="inline-flex h-5 items-center gap-0.5 rounded border border-border bg-muted px-1.5 text-[10px] font-medium text-muted-foreground">
            <Command className="h-2.5 w-2.5" />
            K
          </kbd>
        </div>
      )}
    </div>
  );
}
