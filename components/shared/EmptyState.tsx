"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { FADE_UP, SMOOTH_TRANSITION } from "@/lib/constants";

interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  action?: {
    label: string;
    onClick: () => void;
  };
  secondaryAction?: {
    label: string;
    onClick: () => void;
  };
  className?: string;
}

export function EmptyState({
  icon,
  title,
  description,
  action,
  secondaryAction,
  className,
}: EmptyStateProps) {
  return (
    <motion.div
      className={cn(
        "flex flex-col items-center justify-center text-center",
        "py-16 px-8 rounded-2xl border border-dashed border-border",
        "bg-muted/30",
        className
      )}
      initial="hidden"
      animate="visible"
      variants={{
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: { staggerChildren: 0.08 },
        },
      }}
    >
      {icon && (
        <motion.div
          className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-muted text-muted-foreground"
          variants={FADE_UP}
          transition={SMOOTH_TRANSITION}
        >
          {icon}
        </motion.div>
      )}

      <motion.h3
        className="text-base font-semibold text-foreground mb-1"
        variants={FADE_UP}
        transition={{ ...SMOOTH_TRANSITION, delay: 0.05 }}
      >
        {title}
      </motion.h3>

      {description && (
        <motion.p
          className="text-sm text-muted-foreground max-w-xs leading-relaxed mb-6"
          variants={FADE_UP}
          transition={{ ...SMOOTH_TRANSITION, delay: 0.1 }}
        >
          {description}
        </motion.p>
      )}

      {(action || secondaryAction) && (
        <motion.div
          className="flex items-center gap-3"
          variants={FADE_UP}
          transition={{ ...SMOOTH_TRANSITION, delay: 0.15 }}
        >
          {action && (
            <Button onClick={action.onClick} size="md">
              {action.label}
            </Button>
          )}
          {secondaryAction && (
            <Button
              variant="outline"
              onClick={secondaryAction.onClick}
              size="md"
            >
              {secondaryAction.label}
            </Button>
          )}
        </motion.div>
      )}
    </motion.div>
  );
}
