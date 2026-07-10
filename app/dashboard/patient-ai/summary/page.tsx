"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Sparkles, Bot, AlertTriangle, ShieldCheck, ArrowRight, UserCheck, Calendar } from "lucide-react";
import { usePatientAi } from "@/contexts/PatientAiContext";
import { AISummaryCard } from "@/components/patient-ai/AISummaryCard";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/shared/PageHeader";

export default function IntakeSummaryPage() {
  const router = useRouter();
  const { currentSession, clearSession } = usePatientAi();

  const handleCheckout = () => {
    // Clear and push
    clearSession();
    router.push("/dashboard/patient-ai/completed");
  };

  if (!currentSession || !currentSession.aiSummary) {
    return (
      <div className="flex h-[80vh] items-center justify-center p-6 text-center">
        <div>
          <h2 className="text-lg font-bold text-foreground">Intake Summary Missing</h2>
          <p className="text-xs text-muted-foreground mt-1">Please start a new session from the home screen.</p>
          <Button variant="outline" size="sm" className="mt-4" asChild>
            <Link href="/dashboard/patient-ai">Start New Session</Link>
          </Button>
        </div>
      </div>
    );
  }

  const { isEmergency, priority } = currentSession.aiSummary;

  return (
    <div className="max-w-2xl mx-auto w-full px-6 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-border pb-5">
        <PageHeader
          title="Clinical Triage Summary"
          subtitle="Assistant compiled analysis of patient complaint metrics."
          breadcrumbs={[
            { label: "Intake Portal", href: "/dashboard/patient-ai" },
            { label: "AI Intake Summary" }
          ]}
        />
      </div>

      {/* Warning Alert if high triage priority */}
      {isEmergency && (
        <div className="rounded-3xl border border-rose-500/20 bg-rose-500/5 p-5 flex items-start gap-4 animate-pulse">
          <div className="h-10 w-10 shrink-0 rounded-xl bg-rose-500/10 text-rose-500 flex items-center justify-center">
            <AlertTriangle className="h-5 w-5" />
          </div>
          <div>
            <h4 className="text-sm font-black text-rose-600">Emergency Triage Alert Flagged</h4>
            <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
              Patient reports severe distress (pain rating {currentSession.patientData.painLevel}/10). An SMS alert has been dispatched to on-call clinical surgeons.
            </p>
          </div>
        </div>
      )}

      {/* AISummaryCard component */}
      <AISummaryCard session={currentSession} />

      {/* Next steps action card */}
      <div className="rounded-3xl border border-border bg-card p-5 space-y-4 shadow-sm">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-5 w-5 text-emerald-500" />
          <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground"> Triage Registration Check-In</h4>
        </div>
        <p className="text-xs text-muted-foreground leading-relaxed">
          The summary has been locked and compiled into the EHR queue workspace. Proceed to complete your front-desk check-in:
        </p>

        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <Button
            variant="gradient"
            className="flex-1"
            size="lg"
            onClick={handleCheckout}
            rightIcon={<ArrowRight className="h-4.5 w-4.5" />}
          >
            Complete Check-In
          </Button>

          <Button
            variant="outline"
            className="flex-1"
            size="lg"
            asChild
            leftIcon={<Calendar className="h-4.5 w-4.5" />}
          >
            <Link href="/book-appointment">Book New Slot</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
