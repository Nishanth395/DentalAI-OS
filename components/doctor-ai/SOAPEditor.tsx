"use client";

import * as React from "react";
import type { SOAPNotes } from "@/contexts/DoctorAiContext";

interface SOAPEditorProps {
  notes: SOAPNotes;
  onChange: (soap: Partial<SOAPNotes>) => void;
}

export function SOAPEditor({ notes, onChange }: SOAPEditorProps) {
  const sections: { key: keyof SOAPNotes; label: string; placeholder: string; desc: string }[] = [
    {
      key: "subjective",
      label: "Subjective (S)",
      desc: "Patient symptoms, complaints, pain ratings, and medical history.",
      placeholder: "e.g. Patient reports pain in lower left molar..."
    },
    {
      key: "objective",
      label: "Objective (O)",
      desc: "Clinical findings, intraoral visual examinations, percussion results, and X-ray reviews.",
      placeholder: "e.g. Percussion sensitivity on Tooth #36, deep caries..."
    },
    {
      key: "assessment",
      label: "Assessment (A)",
      desc: "Clinical diagnosis, pulpal state, and periodontal diagnosis.",
      placeholder: "e.g. Symptomatic Irreversible Pulpitis..."
    },
    {
      key: "plan",
      label: "Plan (P)",
      desc: "Proposed treatments, procedures, prescriptions, and follow-up schedules.",
      placeholder: "e.g. Endodontic therapy (RCT) followed by PFM crown..."
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-left">
      {sections.map((sec) => (
        <div key={sec.key} className="rounded-2xl border border-border bg-card p-5 shadow-sm space-y-2 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-foreground uppercase tracking-wide">
                {sec.label}
              </label>
            </div>
            <p className="text-[10px] text-muted-foreground/80 leading-snug mt-0.5">
              {sec.desc}
            </p>
          </div>

          <textarea
            value={notes[sec.key]}
            onChange={(e) => onChange({ [sec.key]: e.target.value })}
            placeholder={sec.placeholder}
            className="w-full min-h-[140px] mt-3 rounded-xl border border-input bg-background px-3 py-2 text-xs leading-relaxed shadow-sm focus:outline-none focus:ring-1 focus:ring-primary placeholder:text-muted-foreground/50 resize-y"
          />
        </div>
      ))}
    </div>
  );
}
