"use client";

import { motion } from "framer-motion";
import { Clock, IndianRupee, ArrowRight } from "lucide-react";
import { cn, formatCurrency } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { FADE_UP, SMOOTH_TRANSITION } from "@/lib/constants";
import type { DentalService } from "@/types";

interface ServiceCardProps {
  service: DentalService;
  onSelect?: (serviceId: string) => void;
  animated?: boolean;
  delay?: number;
  className?: string;
}

export function ServiceCard({
  service,
  onSelect,
  animated = false,
  delay = 0,
  className,
}: ServiceCardProps) {
  const content = (
    <div
      className={cn(
        "group relative flex flex-col rounded-2xl border border-border bg-card p-6",
        "shadow-card transition-all duration-300 ease-smooth",
        "hover:shadow-card-hover hover:-translate-y-1 hover:border-primary/20",
        onSelect && "cursor-pointer",
        className
      )}
      onClick={() => onSelect?.(service.id)}
      role={onSelect ? "button" : undefined}
      tabIndex={onSelect ? 0 : undefined}
      onKeyDown={
        onSelect
          ? (e) => e.key === "Enter" && onSelect(service.id)
          : undefined
      }
    >
      {/* Popular badge */}
      {service.isPopular && (
        <div className="absolute top-4 right-4">
          <Badge variant="default" dot className="text-[10px]">
            Popular
          </Badge>
        </div>
      )}

      {/* Category */}
      <span className="text-[10px] font-semibold tracking-widest uppercase text-muted-foreground mb-3">
        {service.category}
      </span>

      {/* Title */}
      <h3 className="text-base font-bold text-foreground mb-2 leading-tight group-hover:text-primary transition-colors duration-200">
        {service.name}
      </h3>

      {/* Description */}
      <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1">
        {service.description}
      </p>

      {/* Meta */}
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <div className="flex items-center gap-1.5">
          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{service.duration} min</span>
        </div>

        {service.priceFrom && (
          <div className="flex items-center gap-0.5">
            <span>From</span>
            <span className="font-semibold text-foreground ml-0.5">
              {formatCurrency(service.priceFrom)}
            </span>
          </div>
        )}
      </div>

      {onSelect && (
        <div className="mt-3 flex items-center gap-1 text-xs font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          View details
          <ArrowRight className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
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
