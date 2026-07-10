"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { FADE_UP, SMOOTH_TRANSITION } from "@/lib/constants";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  animated?: boolean;
  delay?: number;
  onClick?: () => void;
  padding?: "none" | "sm" | "md" | "lg";
}

const paddingMap = {
  none: "",
  sm: "p-4",
  md: "p-6",
  lg: "p-8",
};

export function GlassCard({
  children,
  className,
  hover = false,
  animated = false,
  delay = 0,
  onClick,
  padding = "md",
}: GlassCardProps) {
  const baseClasses = cn(
    "rounded-2xl glass border border-white/40 dark:border-white/[0.08]",
    "shadow-glass",
    paddingMap[padding],
    hover && [
      "cursor-pointer transition-all duration-300 ease-smooth",
      "hover:shadow-glass-md hover:-translate-y-1",
      "hover:border-primary/20 dark:hover:border-primary/20",
    ],
    className
  );

  if (animated) {
    return (
      <motion.div
        className={baseClasses}
        variants={FADE_UP}
        initial="hidden"
        animate="visible"
        transition={{ ...SMOOTH_TRANSITION, delay }}
        onClick={onClick}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <div className={baseClasses} onClick={onClick}>
      {children}
    </div>
  );
}
