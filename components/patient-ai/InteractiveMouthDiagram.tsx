"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface InteractiveMouthDiagramProps {
  value: string;
  onChange: (val: string) => void;
}

export function InteractiveMouthDiagram({ value, onChange }: InteractiveMouthDiagramProps) {
  const quadrants = [
    { id: "Upper Right", label: "Upper Right", gridClass: "border-b border-r rounded-tl-3xl" },
    { id: "Upper Left", label: "Upper Left", gridClass: "border-b border-l rounded-tr-3xl" },
    { id: "Lower Right", label: "Lower Right", gridClass: "border-t border-r rounded-bl-3xl" },
    { id: "Lower Left", label: "Lower Left", gridClass: "border-t border-l rounded-br-3xl" },
  ];

  return (
    <div className="space-y-4 w-full p-4 rounded-2xl border border-border bg-card shadow-sm text-center">
      <div>
        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">Pain Location Triage</span>
        <p className="text-xs text-muted-foreground mt-0.5">Click the quadrant of your mouth where pain is felt:</p>
      </div>

      {/* Grid mapping quadrants */}
      <div className="grid grid-cols-2 gap-2 max-w-[260px] mx-auto border-2 border-border/80 rounded-3xl p-3 bg-muted/10">
        {quadrants.map((quad) => {
          const isSelected = value === quad.id;
          return (
            <button
              key={quad.id}
              type="button"
              onClick={() => onChange(quad.id)}
              className={cn(
                "h-20 flex flex-col items-center justify-center p-2 text-center text-[10px] font-bold border-border/60 transition-all duration-300",
                quad.gridClass,
                isSelected
                  ? "bg-primary text-white border-primary shadow-glow-primary scale-98"
                  : "bg-card text-muted-foreground hover:bg-muted/30"
              )}
            >
              <span className="text-base mb-1">🦷</span>
              <span className="leading-tight">{quad.label}</span>
            </button>
          );
        })}
      </div>

      {value && (
        <p className="text-[11px] text-primary font-bold">
          Selected region: {value}
        </p>
      )}
    </div>
  );
}
