"use client";

import * as React from "react";
import { Check, Clock, Edit3, ShieldAlert } from "lucide-react";
import { cn } from "@/lib/utils";
import type { AppointmentHistoryItem } from "@/types";

interface AppointmentTimelineProps {
  history?: AppointmentHistoryItem[];
}

export function AppointmentTimeline({ history = [] }: AppointmentTimelineProps) {
  if (history.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-border p-6 text-center text-xs text-muted-foreground">
        No state transition history found for this appointment.
      </div>
    );
  }

  return (
    <div className="relative">
      {/* Vertical line indicator */}
      <div className="absolute left-4.5 top-2 bottom-2 w-px bg-border z-0" aria-hidden="true" />

      <div className="flex flex-col gap-6 relative z-10">
        {history.map((item, idx) => {
          const isLast = idx === history.length - 1;
          
          return (
            <div key={idx} className="flex gap-4 items-start">
              {/* Timeline marker */}
              <div
                className={cn(
                  "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border-2 shadow-sm z-10 transition-colors duration-300",
                  isLast
                    ? "bg-primary border-primary text-white scale-105 shadow-glow-primary"
                    : "bg-background border-border text-muted-foreground"
                )}
              >
                {isLast ? <Clock className="h-4.5 w-4.5" /> : <Check className="h-4 w-4" />}
              </div>

              {/* Timeline content details */}
              <div className="flex-1 min-w-0 pt-0.5">
                <div className="flex flex-wrap items-center justify-between gap-1.5 mb-1">
                  <h4 className={cn("text-xs font-bold uppercase tracking-wider", isLast ? "text-primary" : "text-foreground")}>
                    {item.status.replace("-", " ")}
                  </h4>
                  <span className="text-[10px] text-muted-foreground font-semibold">{item.timestamp}</span>
                </div>
                {item.note && (
                  <p className="text-xs text-muted-foreground leading-relaxed italic mt-0.5">
                    &ldquo;{item.note}&rdquo;
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
