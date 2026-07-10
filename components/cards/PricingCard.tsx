"use client";

import { motion } from "framer-motion";
import { Check, X, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FADE_UP, SMOOTH_TRANSITION } from "@/lib/constants";
import type { PricingPlan, BillingPeriod } from "@/types";
import { formatCurrency } from "@/lib/utils";

interface PricingCardProps {
  plan: PricingPlan;
  billingPeriod?: BillingPeriod;
  onSelect?: (planId: string) => void;
  animated?: boolean;
  delay?: number;
  className?: string;
}

export function PricingCard({
  plan,
  billingPeriod = "monthly",
  onSelect,
  animated = false,
  delay = 0,
  className,
}: PricingCardProps) {
  const price =
    billingPeriod === "monthly" ? plan.priceMonthly : plan.priceAnnually;

  const content = (
    <>
      {/* Popular badge */}
      {plan.isPopular && (
        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
          <Badge variant="gradient" className="shadow-glow-primary px-3 py-1">
            <Sparkles className="h-3 w-3" aria-hidden="true" />
            {plan.badge ?? "Most Popular"}
          </Badge>
        </div>
      )}

      {/* Header */}
      <div className="mb-6">
        <h3 className="text-lg font-bold text-foreground mb-1">{plan.name}</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          {plan.description}
        </p>
      </div>

      {/* Price */}
      <div className="mb-6 flex items-end gap-1">
        <span className="text-4xl font-bold tracking-tight text-foreground">
          {formatCurrency(price)}
        </span>
        <span className="text-muted-foreground text-sm mb-1.5">
          /{billingPeriod === "monthly" ? "mo" : "yr"}
        </span>
      </div>

      {/* CTA */}
      <Button
        variant={plan.isPopular ? "gradient" : plan.ctaVariant ?? "outline"}
        size="lg"
        className="w-full mb-6"
        onClick={() => onSelect?.(plan.id)}
      >
        {plan.cta}
      </Button>

      {/* Divider */}
      <div className="h-px bg-border mb-6" />

      {/* Features */}
      <ul className="flex flex-col gap-3" role="list">
        {plan.features.map((feature, i) => (
          <li
            key={i}
            className={cn(
              "flex items-start gap-3 text-sm",
              feature.included ? "text-foreground" : "text-muted-foreground/60"
            )}
          >
            <span
              className={cn(
                "mt-0.5 flex h-4 w-4 items-center justify-center rounded-full shrink-0",
                feature.included
                  ? "bg-primary/10 text-primary"
                  : "bg-muted text-muted-foreground/40"
              )}
              aria-hidden="true"
            >
              {feature.included ? (
                <Check className="h-2.5 w-2.5" />
              ) : (
                <X className="h-2.5 w-2.5" />
              )}
            </span>
            <span className={feature.included ? "" : "line-through"}>
              {feature.text}
            </span>
          </li>
        ))}
      </ul>
    </>
  );

  const cardClasses = cn(
    "relative flex flex-col rounded-2xl border p-8",
    "transition-all duration-300 ease-smooth",
    plan.isPopular
      ? "border-primary/30 bg-card shadow-glow-primary shadow-glass-md"
      : "border-border bg-card shadow-card hover:shadow-card-hover hover:-translate-y-1",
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
