"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowLeft, Clock, FileText, Download } from "lucide-react";
import { useEmr } from "@/contexts/EmrContext";
import { PatientHeader } from "@/components/emr/PatientHeader";
import { Button } from "@/components/ui/button";

export default function EMRPrescriptionsPage() {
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
          <h3 className="text-sm font-bold text-foreground uppercase tracking-wide">Historical Medication Logs</h3>
          <p className="text-xs text-muted-foreground mt-0.5">Audit trail of all dispensed pharmacology scripts</p>
        </div>

        {activeRecord.prescriptions.length === 0 ? (
          <p className="text-xs text-muted-foreground italic text-center py-6">No historical prescriptions found.</p>
        ) : (
          <div className="space-y-3">
            {activeRecord.prescriptions.map((pr) => (
              <div
                key={pr.id}
                className="flex items-center justify-between rounded-xl border border-border bg-card p-4 text-xs hover:border-primary/10 transition-colors"
              >
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-2 flex-grow min-w-0 pr-4 font-semibold text-foreground">
                  <div className="font-bold text-primary truncate">💊 {pr.medicine}</div>
                  <div className="truncate text-muted-foreground">Dosage: {pr.dose}</div>
                  <div className="truncate text-muted-foreground">Duration: {pr.duration}</div>
                  <div className="truncate text-muted-foreground">Provider: {pr.doctor}</div>
                </div>

                <div className="text-[10px] text-muted-foreground font-mono shrink-0">
                  {pr.date}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
