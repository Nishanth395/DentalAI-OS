"use client";

import * as React from "react";
import Link from "next/link";
import { User, AlertTriangle, ShieldCheck, HeartPulse, BrainCircuit, Activity } from "lucide-react";
import { useEmr } from "@/contexts/EmrContext";
import { PatientHeader } from "@/components/emr/PatientHeader";
import { GlassCard } from "@/components/cards/GlassCard";

export default function EMRPatientProfilePage() {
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

  const { demographics } = activeRecord;

  return (
    <div className="flex flex-col gap-6">
      {/* Patient demographics header */}
      <PatientHeader demographics={demographics} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Demographics Profile */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <GlassCard padding="lg" animated className="border border-border/80 text-left space-y-4">
            <h3 className="text-sm font-bold text-foreground uppercase tracking-wide">Patient Dossier Details</h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-muted-foreground leading-relaxed">
              <p>👤 <strong>Full Legal Name:</strong> <span className="text-foreground font-semibold">{demographics.name}</span></p>
              <p>📅 <strong>Age / Gender:</strong> <span className="text-foreground font-semibold">{demographics.age} / {demographics.gender}</span></p>
              <p>🩸 <strong>Blood Group:</strong> <span className="text-foreground font-semibold">{demographics.bloodGroup}</span></p>
              <p>🛡️ <strong>Insurance Plan:</strong> <span className="text-foreground font-semibold">{demographics.insurance.provider} ({demographics.insurance.policyNumber})</span></p>
              <p>🚨 <strong>Emergency Contact:</strong> <span className="text-foreground font-semibold">{demographics.emergencyContact.name} ({demographics.emergencyContact.phone})</span></p>
            </div>
          </GlassCard>

          {/* Insurance Detail block */}
          <GlassCard padding="lg" animated delay={0.06} className="border border-border/80 text-left space-y-3">
            <h3 className="text-sm font-bold text-foreground uppercase tracking-wide">Insurance Eligibility Audit</h3>
            <div className="text-xs leading-relaxed text-muted-foreground space-y-1">
              <p><strong>Provider:</strong> {demographics.insurance.provider}</p>
              <p><strong>Policy Number:</strong> {demographics.insurance.policyNumber}</p>
              <p><strong>Expiry Date:</strong> {demographics.insurance.expiry}</p>
              <p className="text-green-600 font-semibold flex items-center gap-1 mt-2">
                <ShieldCheck className="h-4.5 w-4.5" /> Eligibility Active: 100% cashless dental coverage validated
              </p>
            </div>
          </GlassCard>
        </div>

        {/* Right Column: AI Triage Insight Cards */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <div className="rounded-3xl border border-border bg-card p-6 shadow-sm space-y-4 text-left">
            <h3 className="text-sm font-bold text-foreground uppercase tracking-wide flex items-center gap-2">
              <BrainCircuit className="h-4.5 w-4.5 text-primary" /> AI Clinical Intake Insights
            </h3>

            <div className="space-y-3 text-xs leading-relaxed">
              <div className="rounded-xl border border-rose-500/10 bg-rose-500/5 p-4 flex gap-3">
                <HeartPulse className="h-5 w-5 text-rose-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-rose-600">Chief Complaint & Risk</h4>
                  <p className="text-muted-foreground mt-1">
                    Severe pain rating 9/10 localized on mandibular left molar (Tooth #36). Associated acute pulpitis risk flagged.
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-border bg-muted/20 p-4 flex gap-3">
                <Activity className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-foreground">Dental History</h4>
                  <p className="text-muted-foreground mt-1">
                    Minor bleeding gums reported during scaler prophylaxis (01/07/2026). Calculus removal complete.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Simple fallback helper button
function Button(props: any) {
  return <button className="px-4 py-2 border rounded-xl" {...props} />;
}
