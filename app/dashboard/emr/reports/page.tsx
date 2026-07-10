"use client";

import * as React from "react";
import Link from "next/link";
import { BarChart3, TrendingUp, ShieldAlert, Sparkles, BrainCircuit } from "lucide-react";
import { useEmr } from "@/contexts/EmrContext";
import { PatientHeader } from "@/components/emr/PatientHeader";
import { Button } from "@/components/ui/button";
import { StatisticCard } from "@/components/cards/StatisticCard";

export default function EMRReportsPage() {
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
    <div className="flex flex-col gap-6 text-left">
      {/* Patient header */}
      <PatientHeader demographics={activeRecord.demographics} />

      <div className="rounded-3xl border border-border bg-card p-6 shadow-glass-md space-y-6">
        <div>
          <h3 className="text-sm font-bold text-foreground uppercase tracking-wide">Patient Health Analytics</h3>
          <p className="text-xs text-muted-foreground mt-0.5">Clinical diagnostics data overview</p>
        </div>

        {/* Analytics row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { label: "Tooth Decay Risk", value: "High", description: "Tooth #36 active pulpitis" },
            { label: "Visits Counter", value: activeRecord.visits.length, description: "Total checked visits" },
            { label: "Allergies Logged", value: activeRecord.demographics.allergies.length, description: "penicillin, latex" },
          ].map((stat, i) => (
            <div key={i} className="rounded-2xl border border-border bg-card p-5 shadow-sm">
              <p className="text-[10px] font-bold text-muted-foreground/60 uppercase tracking-widest leading-none mb-1.5">{stat.label}</p>
              <p className="text-2xl font-black text-foreground">{stat.value}</p>
              <p className="text-[10px] text-muted-foreground mt-1">{stat.description}</p>
            </div>
          ))}
        </div>

        <div className="rounded-2xl border border-primary/20 bg-primary/5 p-5 space-y-3">
          <h4 className="text-xs font-bold text-foreground uppercase tracking-wide flex items-center gap-1.5 leading-none">
            <BrainCircuit className="h-4.5 w-4.5 text-primary shrink-0" /> AI Diagnostic Prognosis
          </h4>
          <p className="text-xs text-muted-foreground leading-relaxed leading-relaxed">
            AI Triage suggests scheduling Tooth #36 RCT sealing within 48 hours to prevent apical abscess expansion. Patient has active dental crown coverage on insurance policy Star Health.
          </p>
        </div>
      </div>
    </div>
  );
}
