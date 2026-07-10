"use client";

import * as React from "react";
import { CheckCircle2, Circle, Clock } from "lucide-react";
import { cn } from "@/lib/utils";
import type { EMRTreatmentPlan } from "@/contexts/EmrContext";

interface TreatmentTimelineProps {
  plan: EMRTreatmentPlan;
}

export function TreatmentTimeline({ plan }: TreatmentTimelineProps) {
  return (
    <div className="rounded-3xl border border-border bg-card p-6 shadow-sm space-y-6 text-left">
      <div className="flex justify-between items-center border-b border-border pb-3">
        <div>
          <span className="text-[9px] font-black uppercase text-primary bg-primary/10 px-2 py-0.5 rounded border border-primary/15">
            Active Treatment Roadmap
          </span>
          <h3 className="text-base font-black text-foreground mt-1.5">{plan.title}</h3>
          <p className="text-xs text-muted-foreground mt-0.5">Assigned Target: Tooth #{plan.toothNumber}</p>
        </div>

        <span className={cn(
          "inline-flex items-center gap-1 px-2.5 py-0.5 border rounded-full text-[9px] font-black uppercase tracking-wider",
          plan.status === "active"
            ? "bg-blue-500/10 text-blue-600 border-blue-200"
            : "bg-green-500/10 text-green-600 border-green-200"
        )}>
          {plan.status}
        </span>
      </div>

      {/* Steps checklist stepper */}
      <div className="space-y-4">
        {plan.steps.map((step, idx) => {
          const isCompleted = step.status === "completed";
          const isInProgress = step.status === "in-progress";

          return (
            <div key={idx} className="flex gap-3.5 items-start">
              {/* Marker Icon */}
              <div className="shrink-0 mt-0.5">
                {isCompleted ? (
                  <CheckCircle2 className="h-5 w-5 text-green-500" />
                ) : isInProgress ? (
                  <Clock className="h-5 w-5 text-blue-500 animate-spin-slow" />
                ) : (
                  <Circle className="h-5 w-5 text-muted-foreground/40" />
                )}
              </div>

              {/* Step info details */}
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start gap-2 flex-wrap">
                  <h4 className={cn(
                    "text-xs font-bold leading-tight",
                    isCompleted ? "text-muted-foreground line-through" : "text-foreground"
                  )}>
                    Visit {step.visitNumber}: {step.label}
                  </h4>
                  {step.date && (
                    <span className="text-[10px] text-muted-foreground font-semibold">{step.date}</span>
                  )}
                </div>
                <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
