"use client";

import { useState } from "react";
import { SectionContainer } from "@/components/shared/SectionContainer";
import { PageHeader } from "@/components/shared/PageHeader";
import { AnimatedBackground } from "@/components/shared/AnimatedBackground";
import { PricingCard } from "@/components/cards/PricingCard";
import { Badge } from "@/components/ui/badge";
import { PRICING_PLANS } from "@/lib/constants";
import type { BillingPeriod } from "@/types";

export default function PricingPage() {
  const [billing, setBilling] = useState<BillingPeriod>("monthly");

  return (
    <AnimatedBackground variant="mesh" className="min-h-screen">
      <SectionContainer>
        <PageHeader
          title="Simple, transparent pricing"
          subtitle="Start free, scale as you grow. No hidden fees, no long-term contracts."
          breadcrumbs={[{ label: "Pricing" }]}
        />

        {/* Billing toggle */}
        <div className="flex items-center justify-center gap-3 mt-8 mb-12">
          <button
            className={billing === "monthly" ? "text-foreground font-semibold text-sm" : "text-muted-foreground text-sm"}
            onClick={() => setBilling("monthly")}
          >
            Monthly
          </button>
          <button
            onClick={() => setBilling(billing === "monthly" ? "annually" : "monthly")}
            className="relative h-6 w-11 rounded-full bg-primary transition-colors"
            role="switch"
            aria-checked={billing === "annually"}
            aria-label="Toggle billing period"
          >
            <span
              className="absolute top-1 h-4 w-4 rounded-full bg-white shadow transition-transform duration-200"
              style={{ left: billing === "annually" ? "calc(100% - 20px)" : "4px" }}
            />
          </button>
          <button
            className={billing === "annually" ? "text-foreground font-semibold text-sm" : "text-muted-foreground text-sm"}
            onClick={() => setBilling("annually")}
          >
            Annually
            <Badge variant="success" className="ml-2 text-[10px]">Save 20%</Badge>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          {PRICING_PLANS.map((plan, i) => (
            <PricingCard
              key={plan.id}
              plan={plan}
              billingPeriod={billing}
              animated
              delay={i * 0.08}
            />
          ))}
        </div>
      </SectionContainer>
    </AnimatedBackground>
  );
}
