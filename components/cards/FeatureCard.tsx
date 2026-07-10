"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { FADE_UP, SMOOTH_TRANSITION } from "@/lib/constants";

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  badge?: string;
  href?: string;
  className?: string;
  animated?: boolean;
  delay?: number;
  accentColor?: string;
}

export function FeatureCard({
  icon,
  title,
  description,
  badge,
  href,
  className,
  animated = false,
  delay = 0,
  accentColor = "bg-primary/10 text-primary",
}: FeatureCardProps) {
  const content = (
    <>
      {/* Icon */}
      <div
        className={cn(
          "inline-flex h-12 w-12 items-center justify-center rounded-2xl mb-5",
          "transition-transform duration-300 group-hover:scale-110",
          accentColor
        )}
        aria-hidden="true"
      >
        {icon}
      </div>

      {/* Badge */}
      {badge && (
        <span className="inline-block mb-3 text-[10px] font-semibold tracking-widest uppercase text-primary/70 bg-primary/8 px-2.5 py-1 rounded-full border border-primary/15">
          {badge}
        </span>
      )}

      {/* Title */}
      <h3 className="text-base font-semibold text-foreground mb-2 leading-tight">
        {title}
      </h3>

      {/* Description */}
      <p className="text-sm text-muted-foreground leading-relaxed">
        {description}
      </p>

      {/* Arrow (if href) */}
      {href && (
        <div className="mt-4 flex items-center gap-1 text-sm font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          Learn more
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
        </div>
      )}
    </>
  );

  const cardClasses = cn(
    "group relative flex flex-col rounded-2xl border border-border bg-card p-6",
    "shadow-card transition-all duration-300 ease-smooth",
    href && "cursor-pointer hover:shadow-card-hover hover:-translate-y-1 hover:border-primary/20",
    className
  );

  if (animated) {
    return (
      <motion.div
        className={cardClasses}
        variants={FADE_UP}
        initial="hidden"
        animate="visible"
        transition={{ ...SMOOTH_TRANSITION, delay }}
      >
        {content}
      </motion.div>
    );
  }

  return <div className={cardClasses}>{content}</div>;
}
