"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

interface DrawerProps {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
  side?: "left" | "right";
  title?: string;
  description?: string;
  className?: string;
  width?: string;
}

export function Drawer({
  open,
  onClose,
  children,
  side = "right",
  title,
  description,
  className,
  width = "380px",
}: DrawerProps) {
  // Close on Escape key
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  // Lock body scroll when open
  React.useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const slideVariants = {
    hidden: {
      x: side === "right" ? "100%" : "-100%",
      opacity: 0,
    },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        type: "spring" as const,
        stiffness: 400,
        damping: 35,
      },
    },
    exit: {
      x: side === "right" ? "100%" : "-100%",
      opacity: 0,
      transition: {
        duration: 0.25,
        ease: "easeIn" as const,
      },
    },
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Drawer Panel */}
          <motion.div
            className={cn(
              "fixed top-0 z-50 h-full flex flex-col",
              "bg-card border-border shadow-glass-lg",
              "focus:outline-none",
              side === "right" ? "right-0 border-l" : "left-0 border-r",
              className
            )}
            style={{ width }}
            variants={slideVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            role="dialog"
            aria-modal="true"
            aria-label={title ?? "Drawer"}
          >
            {/* Drawer Header */}
            {(title || description) && (
              <div className="flex items-start justify-between p-6 border-b border-border shrink-0">
                <div className="flex flex-col gap-1">
                  {title && (
                    <h2 className="text-lg font-semibold text-foreground leading-tight">
                      {title}
                    </h2>
                  )}
                  {description && (
                    <p className="text-sm text-muted-foreground">{description}</p>
                  )}
                </div>
                <button
                  onClick={onClose}
                  className={cn(
                    "rounded-lg p-1.5 text-muted-foreground ml-4 shrink-0",
                    "transition-all duration-200 hover:bg-muted hover:text-foreground",
                    "focus:outline-none focus:ring-2 focus:ring-ring"
                  )}
                  aria-label="Close drawer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            )}

            {/* Drawer Body */}
            <div className="flex-1 overflow-y-auto p-6">{children}</div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
