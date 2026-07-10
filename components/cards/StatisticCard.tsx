"use client";

import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { cn } from "@/lib/utils";
import { FADE_UP, SMOOTH_TRANSITION } from "@/lib/constants";
import type { Statistic } from "@/types";

interface StatisticCardProps {
  stat: Statistic;
  icon?: React.ReactNode;
  animated?: boolean;
  delay?: number;
  className?: string;
}

export function StatisticCard({
  stat,
  icon,
  animated = false,
  delay = 0,
  className,
}: StatisticCardProps) {
  const trendIcon = {
    up: TrendingUp,
    down: TrendingDown,
    neutral: Minus,
  }[stat.trendDirection ?? "neutral"];

  const trendColor = {
    up: "text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-950",
    down: "text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950",
    neutral: "text-muted-foreground bg-muted",
  }[stat.trendDirection ?? "neutral"];

  const TrendIcon = trendIcon;

  const content = (
    <div
      className={cn(
        "rounded-2xl border border-border bg-card p-6 shadow-card",
        "transition-all duration-300 hover:shadow-card-hover",
        className
      )}
    >
      <div className="flex items-start justify-between mb-4">
        {/* Label */}
        <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>

        {/* Icon slot */}
        {icon && (
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
            {icon}
          </div>
        )}
      </div>

      {/* Value */}
      <div className="flex items-end gap-2 mb-2">
        <span className="text-3xl font-bold tracking-tight text-foreground leading-none">
          {stat.value}
        </span>
        {stat.unit && (
          <span className="text-sm text-muted-foreground mb-0.5">{stat.unit}</span>
        )}
      </div>

      {/* Trend */}
      {stat.trend !== undefined && (
        <div className="flex items-center gap-1.5">
          <span
            className={cn(
              "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium",
              trendColor
            )}
          >
            <TrendIcon className="h-3 w-3" aria-hidden="true" />
            {Math.abs(stat.trend)}%
          </span>
          {stat.description && (
            <span className="text-xs text-muted-foreground">{stat.description}</span>
          )}
        </div>
      )}
    </div>
  );

  if (animated) {
    return (
      <motion.div
        variants={FADE_UP}
        initial="hidden"
        animate="visible"
        transition={{ ...SMOOTH_TRANSITION, delay }}
      >
        {content}
      </motion.div>
    );
  }

  return content;
}
