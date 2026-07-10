"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface PainSliderProps {
  value: number;
  onChange: (val: number) => void;
}

export function PainSlider({ value, onChange }: PainSliderProps) {
  // Label and color indicators based on pain level
  const getPainDetails = (val: number) => {
    if (val === 0) return { label: "No Pain", color: "text-teal-500", bg: "bg-teal-500", desc: "No dental distress reported." };
    if (val <= 3) return { label: "Mild Pain", color: "text-green-500", bg: "bg-green-500", desc: "Noticeable, but easily managed." };
    if (val <= 6) return { label: "Moderate Pain", color: "text-amber-500", bg: "bg-amber-500", desc: "Interferes with focus or eating." };
    if (val <= 8) return { label: "Severe Pain", color: "text-orange-500", bg: "bg-orange-500", desc: "Constant, throbbing distress." };
    return { label: "Emergency Pain", color: "text-rose-600 animate-pulse", bg: "bg-rose-600", desc: "Unbearable distress. Triaged immediately." };
  };

  const details = getPainDetails(value);

  return (
    <div className="space-y-4 w-full p-4 rounded-2xl border border-border bg-card shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <span className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">Pain Level Assessment</span>
          <h4 className={cn("text-base font-black mt-0.5", details.color)}>{details.label}</h4>
        </div>
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-muted font-mono font-black text-foreground border border-border">
          {value}
        </div>
      </div>

      <div className="relative pt-2">
        <input
          type="range"
          min="0"
          max="10"
          step="1"
          value={value}
          onChange={(e) => onChange(parseInt(e.target.value))}
          className="w-full h-2 rounded-lg appearance-none cursor-pointer bg-muted accent-primary focus:outline-none"
        />

        {/* Level markers */}
        <div className="flex justify-between text-[10px] text-muted-foreground/60 font-bold px-1 mt-2">
          <span>0</span>
          <span>2</span>
          <span>4</span>
          <span>6</span>
          <span>8</span>
          <span>10</span>
        </div>
      </div>

      <p className="text-[11px] text-muted-foreground leading-relaxed italic">
        {details.desc}
      </p>
    </div>
  );
}
