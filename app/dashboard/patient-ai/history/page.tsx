"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowLeft, Clock, History, AlertTriangle, ArrowRight, FileText } from "lucide-react";
import { usePatientAi } from "@/contexts/PatientAiContext";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/shared/PageHeader";

export default function IntakeHistoryPage() {
  const { historySessions } = usePatientAi();

  const getPriorityStyle = (p: string) => {
    if (p === "Emergency") return "bg-red-500/10 text-red-600 border-red-500/20";
    if (p === "High") return "bg-orange-500/10 text-orange-600 border-orange-500/20";
    if (p === "Medium") return "bg-amber-500/10 text-amber-600 border-amber-500/20";
    return "bg-blue-500/10 text-blue-600 border-blue-500/20";
  };

  return (
    <div className="max-w-2xl mx-auto w-full px-6 py-10 space-y-8">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Button variant="outline" size="icon-sm" asChild>
          <Link href="/dashboard/patient-ai" aria-label="Go back">
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
        <PageHeader
          title="Past Triage Sessions"
          subtitle="Review previous conversational intakes."
          breadcrumbs={[
            { label: "Intake Portal", href: "/dashboard/patient-ai" },
            { label: "Past Sessions" }
          ]}
        />
      </div>

      {/* History sessions list */}
      <div className="space-y-4">
        {historySessions.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-border p-12 text-center text-xs text-muted-foreground flex flex-col items-center justify-center min-h-[300px]">
            <History className="h-10 w-10 text-muted-foreground/40 mb-3" />
            No previous intake sessions found. Complete your first intake!
            <Button variant="gradient" size="sm" className="mt-4" asChild>
              <Link href="/patient-ai">Start New Intake</Link>
            </Button>
          </div>
        ) : (
          historySessions.map((session) => (
            <div
              key={session.id}
              className="rounded-2xl border border-border bg-card p-5 shadow-sm space-y-3 hover:border-primary/20 transition-all text-left"
            >
              <div className="flex justify-between items-start gap-4">
                <div>
                  <span className="text-[10px] font-bold text-muted-foreground/60 uppercase">
                    Session ID: {session.id} • {session.date}
                  </span>
                  <h4 className="text-sm font-bold text-foreground mt-0.5">
                    {session.patientData.name} ({session.patientData.age} y/o)
                  </h4>
                </div>
                
                {session.aiSummary && (
                  <span
                    className={`inline-flex items-center border rounded-full px-2.5 py-0.5 text-[9px] font-black uppercase tracking-wider ${getPriorityStyle(
                      session.aiSummary.priority
                    )}`}
                  >
                    {session.aiSummary.priority}
                  </span>
                )}
              </div>

              <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                {session.aiSummary?.clinicalOverview}
              </p>

              <div className="border-t border-border/60 pt-3 flex justify-between items-center text-xs">
                <span className="text-[10px] font-bold text-muted-foreground/60">
                  📎 {session.uploads.length} reports uploaded
                </span>
                
                <span className="text-primary font-bold flex items-center gap-1">
                  Saved locally <CheckCircleIcon className="h-3.5 w-3.5 text-green-500" />
                </span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

// Inline mini icon since we didn't import CheckCircle
function CheckCircleIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}
