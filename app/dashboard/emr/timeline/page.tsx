"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowLeft, Clock, Stethoscope, FileText, CheckCircle2 } from "lucide-react";
import { useEmr } from "@/contexts/EmrContext";
import { PatientHeader } from "@/components/emr/PatientHeader";
import { Button } from "@/components/ui/button";

export default function EMRTimelinePage() {
  const { activeRecord } = useEmr();

  if (!activeRecord) {
    return (
      <div className="flex h-[80vh] items-center justify-center p-6 text-center">
        <div>
          <h2 className="text-lg font-bold text-foreground">No Record Selected</h2>
          <p className="text-xs text-muted-foreground mt-1">Please select an active patient first.</p>
          <Button variant="outline" size="sm" className="mt-4" asChild>
            <Link href="/dashboard/emr">Back to Archive</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Patient header */}
      <PatientHeader demographics={activeRecord.demographics} />

      <div className="rounded-3xl border border-border bg-card p-6 shadow-glass-md text-left space-y-6">
        <div>
          <h3 className="text-sm font-bold text-foreground uppercase tracking-wide">EHR Timeline Tracker</h3>
          <p className="text-xs text-muted-foreground mt-0.5">Chronological timeline of all check-in visits</p>
        </div>

        {activeRecord.visits.length === 0 ? (
          <p className="text-xs text-muted-foreground italic text-center py-6">No visit history tracked.</p>
        ) : (
          <div className="relative">
            {/* Line */}
            <div className="absolute left-4.5 top-2 bottom-2 w-px bg-border z-0" />

            <div className="flex flex-col gap-6 relative z-10 text-xs">
              {activeRecord.visits.map((visit) => (
                <div key={visit.id} className="flex gap-4 items-start">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary border border-primary/20">
                    <Stethoscope className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-muted-foreground/60 uppercase">{visit.date}</span>
                    <h4 className="font-bold text-foreground mt-0.5">{visit.diagnosis}</h4>
                    <p className="text-muted-foreground">Provider: {visit.doctor}</p>
                    {visit.treatments.map((t, idx) => (
                      <span
                        key={idx}
                        className="inline-block mt-2 bg-teal-500/5 text-teal-600 dark:text-teal-400 text-[9px] font-black uppercase px-2 py-0.5 rounded border border-teal-500/10"
                      >
                        Procedure: Tooth #{t.tooth} — {t.procedure}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
