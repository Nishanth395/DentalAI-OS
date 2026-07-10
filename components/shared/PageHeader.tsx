"use client";

import { motion } from "framer-motion";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { cn } from "@/lib/utils";
import type { PageHeaderProps } from "@/types";
import { FADE_UP, STAGGER_CHILDREN, SMOOTH_TRANSITION } from "@/lib/constants";

export function PageHeader({
  title,
  subtitle,
  breadcrumbs,
  actions,
}: PageHeaderProps) {
  return (
    <motion.div
      className="flex flex-col gap-4 mb-8"
      variants={STAGGER_CHILDREN}
      initial="hidden"
      animate="visible"
    >
      {breadcrumbs && breadcrumbs.length > 0 && (
        <motion.div variants={FADE_UP} transition={SMOOTH_TRANSITION}>
          <Breadcrumb items={breadcrumbs} />
        </motion.div>
      )}

      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div className="flex flex-col gap-1.5">
          <motion.h1
            className={cn(
              "text-2xl md:text-3xl font-bold tracking-tight text-foreground",
              "leading-tight"
            )}
            variants={FADE_UP}
            transition={SMOOTH_TRANSITION}
          >
            {title}
          </motion.h1>
          {subtitle && (
            <motion.p
              className="text-muted-foreground text-base leading-relaxed max-w-2xl"
              variants={FADE_UP}
              transition={{ ...SMOOTH_TRANSITION, delay: 0.05 }}
            >
              {subtitle}
            </motion.p>
          )}
        </div>

        {actions && (
          <motion.div
            className="flex items-center gap-3 shrink-0"
            variants={FADE_UP}
            transition={{ ...SMOOTH_TRANSITION, delay: 0.1 }}
          >
            {actions}
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
