"use client";

import * as React from "react";
import { Plus, Trash2, ShieldAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { ScribePrescriptionItem } from "@/contexts/DoctorAiContext";

interface PrescriptionEditorProps {
  items: ScribePrescriptionItem[];
  onAdd: (item: ScribePrescriptionItem) => void;
  onRemove: (medicine: string) => void;
}

export function PrescriptionEditor({ items, onAdd, onRemove }: PrescriptionEditorProps) {
  const [medicine, setMedicine] = React.useState("");
  const [dose, setDose] = React.useState("");
  const [frequency, setFrequency] = React.useState("");
  const [duration, setDuration] = React.useState("");

  const handleAdd = () => {
    if (!medicine || !dose || !frequency || !duration) return;
    onAdd({ medicine, dose, frequency, duration });
    setMedicine("");
    setDose("");
    setFrequency("");
    setDuration("");
  };

  return (
    <div className="rounded-2xl border border-border bg-card p-5 shadow-sm space-y-5 text-left">
      <div className="flex items-center justify-between border-b border-border/60 pb-3">
        <div>
          <h4 className="text-xs font-bold text-foreground uppercase tracking-wide">Clinical Prescription Slip</h4>
          <p className="text-[10px] text-muted-foreground mt-0.5">Dispense medications and schedule dosages</p>
        </div>
      </div>

      {/* Add form */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 items-end bg-muted/20 border border-border/60 p-4 rounded-xl">
        <div className="sm:col-span-1">
          <Input
            label="Medicine Name"
            placeholder="e.g. Amoxicillin 500mg"
            value={medicine}
            onChange={(e) => setMedicine(e.target.value)}
          />
        </div>
        <div>
          <Input
            label="Dosage"
            placeholder="e.g. 1 capsule"
            value={dose}
            onChange={(e) => setDose(e.target.value)}
          />
        </div>
        <div>
          <Input
            label="Frequency"
            placeholder="e.g. 3 times daily"
            value={frequency}
            onChange={(e) => setFrequency(e.target.value)}
          />
        </div>
        <div className="flex gap-2 items-end">
          <div className="flex-1">
            <Input
              label="Duration"
              placeholder="e.g. 5 days"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
            />
          </div>
          <Button variant="gradient" size="icon" onClick={handleAdd} disabled={!medicine || !dose}>
            <Plus className="h-4.5 w-4.5" />
          </Button>
        </div>
      </div>

      {/* List of items */}
      {items.length === 0 ? (
        <p className="text-xs text-muted-foreground italic text-center py-4">No medications drafted yet.</p>
      ) : (
        <div className="space-y-2">
          {items.map((item, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between rounded-xl border border-border bg-card p-3.5 text-xs hover:border-primary/10 transition-colors"
            >
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-2 flex-grow min-w-0 pr-4 font-medium text-foreground">
                <div className="font-bold text-primary truncate">{item.medicine}</div>
                <div className="truncate text-muted-foreground">Dose: {item.dose}</div>
                <div className="truncate text-muted-foreground">Freq: {item.frequency}</div>
                <div className="truncate text-muted-foreground">Duration: {item.duration}</div>
              </div>

              <Button
                variant="ghost"
                size="icon-sm"
                onClick={() => onRemove(item.medicine)}
                className="text-muted-foreground hover:text-red-500 shrink-0"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
