"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowLeft, Search, FileText } from "lucide-react";
import { useEmr } from "@/contexts/EmrContext";
import { PatientHeader } from "@/components/emr/PatientHeader";
import { VisitTimeline } from "@/components/emr/VisitTimeline";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function EMRHistoryPage() {
  const { activeRecord } = useEmr();
  const [search, setSearch] = React.useState("");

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

  const filteredVisits = activeRecord.visits.filter(
    (v) =>
      v.diagnosis.toLowerCase().includes(search.toLowerCase()) ||
      v.doctor.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex flex-col gap-6">
      {/* Patient header */}
      <PatientHeader demographics={activeRecord.demographics} />

      <div className="rounded-3xl border border-border bg-card p-6 shadow-glass-md flex flex-col gap-4 text-left">
        <div className="flex justify-between items-center border-b border-border/60 pb-3">
          <div>
            <h3 className="text-sm font-bold text-foreground uppercase tracking-wide">Consultation History Archives</h3>
            <p className="text-xs text-muted-foreground mt-0.5">Filter past SOAP diagnosis files</p>
          </div>
        </div>

        {/* Search bar */}
        <div className="max-w-md">
          <Input
            placeholder="Search diagnosis or doctor..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            leftIcon={<Search className="h-4.5 w-4.5" />}
          />
        </div>

        {/* Timeline list */}
        <VisitTimeline visits={filteredVisits} />
      </div>
    </div>
  );
}
