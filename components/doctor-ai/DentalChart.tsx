"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface DentalChartProps {
  selectedTooth: string | null;
  onToothSelect: (toothNum: string) => void;
  completedTeeth?: string[];
}

export function DentalChart({ selectedTooth, onToothSelect, completedTeeth = [] }: DentalChartProps) {
  // Tooth numbers in FDI notation
  const upperRight = ["18", "17", "16", "15", "14", "13", "12", "11"];
  const upperLeft = ["21", "22", "23", "24", "25", "26", "27", "28"];
  const lowerLeft = ["38", "37", "36", "35", "34", "33", "32", "31"];
  const lowerRight = ["41", "42", "43", "44", "45", "46", "47", "48"];

  const renderTeethRow = (teeth: string[]) => {
    return (
      <div className="flex justify-center gap-1">
        {teeth.map((t) => {
          const isSelected = selectedTooth === t;
          const isCompleted = completedTeeth.includes(t);
          
          return (
            <button
              key={t}
              type="button"
              onClick={() => onToothSelect(t)}
              className={cn(
                "h-10 w-9 rounded-lg border font-mono text-[10px] font-black flex flex-col items-center justify-center transition-all duration-200 select-none",
                isSelected
                  ? "bg-primary border-primary text-white shadow-glow-primary scale-95"
                  : isCompleted
                  ? "bg-teal-500/10 border-teal-500/30 text-teal-600 dark:text-teal-400"
                  : "bg-card border-border hover:bg-muted text-muted-foreground hover:text-foreground"
              )}
            >
              <span className="text-[10px] leading-none mb-0.5">🦷</span>
              <span>{t}</span>
            </button>
          );
        })}
      </div>
    );
  };

  return (
    <div className="space-y-4 w-full p-4 rounded-2xl border border-border bg-card shadow-sm text-center">
      <div>
        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">Interactive Dental Chart (FDI)</span>
        <p className="text-[10px] text-muted-foreground mt-0.5">Select a tooth to view details or assign dental procedures:</p>
      </div>

      <div className="space-y-6 py-2 overflow-x-auto">
        {/* Upper Jaw Row */}
        <div className="space-y-1">
          <p className="text-[9px] font-black text-muted-foreground/60 uppercase">Maxillary (Upper Jaw)</p>
          <div className="flex justify-center gap-4">
            {renderTeethRow(upperRight)}
            <div className="w-px bg-border/80 h-10" />
            {renderTeethRow(upperLeft)}
          </div>
        </div>

        {/* Lower Jaw Row */}
        <div className="space-y-1">
          <p className="text-[9px] font-black text-muted-foreground/60 uppercase">Mandibular (Lower Jaw)</p>
          <div className="flex justify-center gap-4">
            {renderTeethRow(lowerRight)}
            <div className="w-px bg-border/80 h-10" />
            {renderTeethRow(lowerLeft)}
          </div>
        </div>
      </div>

      <div className="flex justify-center gap-6 text-[10px] text-muted-foreground font-semibold pt-1 border-t border-border/40">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded bg-primary" /> Active Selection
        </div>
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded bg-teal-500/20 border border-teal-500/40" /> Assigned Procedures
        </div>
      </div>
    </div>
  );
}
