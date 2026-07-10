"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowLeft, Clock, Stethoscope, FileText, CheckCircle2 } from "lucide-react";
import { useEmr } from "@/contexts/EmrContext";
import { PatientHeader } from "@/components/emr/PatientHeader";
import { DentalChart } from "@/components/doctor-ai/DentalChart";
import { TreatmentTimeline } from "@/components/emr/TreatmentTimeline";
import { Button } from "@/components/ui/button";

export default function EMRTreatmentPlanPage() {
  const { activeRecord } = useEmr();
  const [selectedTooth, setSelectedTooth] = React.useState<string | null>(null);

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

  // Find all procedures completed or assigned on selected tooth
  const toothHistory = activeRecord.visits
    .flatMap((v) =>
      v.treatments
        .filter((t) => t.tooth === selectedTooth)
        .map((t) => ({ date: v.date, doctor: v.doctor, procedure: t.procedure, cost: t.cost }))
    );

  const completedTeeth = activeRecord.visits.flatMap((v) => v.treatments.map((t) => t.tooth));

  return (
    <div className="flex flex-col gap-6 text-left">
      {/* Patient header */}
      <PatientHeader demographics={activeRecord.demographics} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Dental Chart & Tooth audit */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <DentalChart
            selectedTooth={selectedTooth}
            onToothSelect={(tooth) => setSelectedTooth(tooth)}
            completedTeeth={completedTeeth}
          />

          {/* Tooth Treatment history */}
          {selectedTooth && (
            <div className="rounded-2xl border border-primary/20 bg-primary/5 p-5 space-y-3">
              <h4 className="text-xs font-bold text-foreground uppercase tracking-wide">
                Tooth #{selectedTooth} Clinical History
              </h4>
              
              {toothHistory.length === 0 ? (
                <p className="text-xs text-muted-foreground italic">No historical procedures recorded on Tooth #{selectedTooth}.</p>
              ) : (
                <div className="space-y-3 text-xs leading-relaxed">
                  {toothHistory.map((h, i) => (
                    <div key={i} className="flex justify-between items-start py-2 border-b border-border/40 last:border-0">
                      <div>
                        <p className="font-bold text-foreground">{h.procedure}</p>
                        <p className="text-[10px] text-muted-foreground">Provider: {h.doctor} • Date: {h.date}</p>
                      </div>
                      <span className="font-bold text-foreground">₹{h.cost}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right: Treatment Roadmap Timeline */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          {activeRecord.treatmentPlans.map((plan) => (
            <TreatmentTimeline key={plan.id} plan={plan} />
          ))}

          {activeRecord.treatmentPlans.length === 0 && (
            <p className="text-xs text-muted-foreground italic text-center py-6 bg-card border border-border rounded-2xl p-4">
              No active treatment roadmaps assigned.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
