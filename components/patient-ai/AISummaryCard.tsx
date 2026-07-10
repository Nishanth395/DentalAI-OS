"use client";

import * as React from "react";
import { ShieldAlert, User, Clock, AlertTriangle, FileText, CheckSquare, Stethoscope } from "lucide-react";
import { cn } from "@/lib/utils";
import type { IntakeSession } from "@/contexts/PatientAiContext";

interface AISummaryCardProps {
  session: IntakeSession;
}

export function AISummaryCard({ session }: AISummaryCardProps) {
  const { patientData, uploads, aiSummary } = session;

  const priorityStyles = {
    Low: "bg-blue-50/50 dark:bg-blue-950/30 text-blue-600 dark:text-blue-400 border-blue-200 dark:border-blue-800/40",
    Medium: "bg-amber-50/50 dark:bg-amber-950/30 text-amber-600 dark:text-amber-400 border-amber-200 dark:border-amber-800/40",
    High: "bg-orange-50/50 dark:bg-orange-950/30 text-orange-600 dark:text-orange-400 border-orange-200 dark:border-orange-800/40 animate-pulse",
    Emergency: "bg-rose-50/50 dark:bg-rose-950/30 text-rose-600 dark:text-rose-400 border-rose-200 dark:border-rose-800/40 animate-ping-custom",
  };

  const priorityVal = aiSummary?.priority || "Low";

  return (
    <div className="rounded-3xl border border-border bg-card p-6 shadow-glass-md space-y-6 text-left">
      {/* Triage Banner */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-border/80 pb-5">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
            <User className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-base font-black text-foreground">{patientData.name}</h3>
            <p className="text-xs text-muted-foreground">
              {patientData.age} years old • {patientData.gender}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {aiSummary?.isEmergency && (
            <span className="inline-flex items-center gap-1 text-[10px] font-black uppercase bg-red-500 text-white px-2.5 py-0.5 rounded-full border border-red-600 shadow-md">
              <ShieldAlert className="h-3.5 w-3.5 animate-bounce" /> Emergency Flag
            </span>
          )}
          <span
            className={cn(
              "inline-flex items-center border rounded-full px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider",
              priorityStyles[priorityVal]
            )}
          >
            Triage: {priorityVal}
          </span>
        </div>
      </div>

      {/* Main clinical sections */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left column */}
        <div className="space-y-5">
          {/* Pain Scale & Location */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-muted-foreground/60 uppercase tracking-widest leading-none">
              Pain Scale & Location
            </h4>
            <div className="flex gap-4 items-center">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-muted border border-border font-mono font-black text-base text-foreground shadow-sm">
                {patientData.painLevel}/10
              </div>
              <div>
                <p className="text-xs font-bold text-foreground">
                  Pain Area: {patientData.painLocation || "General Dentition"}
                </p>
                <p className="text-[10px] text-muted-foreground leading-none mt-0.5">
                  Pain Severity: {patientData.painLevel >= 9 ? "Critical" : patientData.painLevel >= 6 ? "Severe" : patientData.painLevel >= 3 ? "Moderate" : "Mild"}
                </p>
              </div>
            </div>
          </div>

          {/* Chief Complaint */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-muted-foreground/60 uppercase tracking-widest leading-none">
              Chief Complaint
            </h4>
            <p className="text-xs text-foreground bg-muted/30 border border-border/60 rounded-xl p-3 leading-relaxed italic">
              &ldquo;{patientData.chiefComplaint}&rdquo;
            </p>
          </div>

          {/* Symptoms */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-muted-foreground/60 uppercase tracking-widest leading-none">
              Symptom Profile
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {patientData.symptoms.length === 0 ? (
                <span className="text-xs text-muted-foreground">No specific symptoms logged.</span>
              ) : (
                patientData.symptoms.map((s) => (
                  <span key={s} className="bg-primary/5 text-primary text-[10px] font-bold uppercase px-2 py-0.5 rounded border border-primary/10">
                    {s.replace("-", " ")}
                  </span>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Right column */}
        <div className="space-y-5">
          {/* Medical History */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-muted-foreground/60 uppercase tracking-widest leading-none">
              Medical History & Allergies
            </h4>
            
            <div className="space-y-2 text-xs">
              <div className="p-3 rounded-xl border border-border bg-card">
                <p className="font-bold text-foreground">Conditions:</p>
                <p className="text-muted-foreground mt-0.5">
                  {patientData.medicalHistory.join(", ") || "No underlying conditions reported."}
                </p>
              </div>

              {patientData.allergies.length > 0 ? (
                <div className="p-3 rounded-xl border border-rose-500/20 bg-rose-500/5 text-rose-700 dark:text-rose-400">
                  <p className="font-bold flex items-center gap-1 text-rose-600">
                    <AlertTriangle className="h-4.5 w-4.5 shrink-0" /> Allergies Alert:
                  </p>
                  <p className="mt-0.5 font-semibold">
                    {patientData.allergies.join(", ")}
                  </p>
                </div>
              ) : (
                <div className="p-3 rounded-xl border border-border bg-card">
                  <p className="font-bold text-foreground">Allergies:</p>
                  <p className="text-muted-foreground mt-0.5">No drug allergies reported.</p>
                </div>
              )}
            </div>
          </div>

          {/* Medicines & Contact */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-muted-foreground/60 uppercase tracking-widest leading-none">
              Current Medications
            </h4>
            <p className="text-xs text-muted-foreground leading-relaxed">
              {patientData.currentMedicines || "None currently reported."}
            </p>
          </div>
        </div>
      </div>

      {/* Clinical AI Summary block */}
      <div className="border-t border-border/80 pt-5 space-y-3">
        <h4 className="text-xs font-bold text-muted-foreground/60 uppercase tracking-widest leading-none flex items-center gap-1.5">
          <FileText className="h-4.5 w-4.5 text-primary" /> Assistant Clinical Intake Summary
        </h4>
        <p className="text-xs text-foreground leading-relaxed bg-muted/40 border border-border/80 rounded-2xl p-4 min-h-[70px]">
          {aiSummary?.clinicalOverview || "No summary text generated yet."}
        </p>
      </div>

      {/* Recommendations & next steps */}
      {aiSummary?.recommendations && aiSummary.recommendations.length > 0 && (
        <div className="space-y-2.5">
          <h4 className="text-xs font-bold text-muted-foreground/60 uppercase tracking-widest leading-none">
            AI Triage Recommendations
          </h4>
          <ul className="list-disc list-inside text-xs text-muted-foreground space-y-1">
            {aiSummary.recommendations.map((rec, i) => (
              <li key={i}>{rec}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Uploaded Diagnostic Reports */}
      {uploads.length > 0 && (
        <div className="border-t border-border/60 pt-5 space-y-3">
          <h4 className="text-xs font-bold text-muted-foreground/60 uppercase tracking-widest leading-none">
            Uploaded Scan Attachments
          </h4>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {uploads.map((file, idx) => (
              <div key={idx} className="flex items-center gap-2 border border-border rounded-xl p-2.5 bg-muted/20 text-[11px]">
                <div className="h-7 w-7 rounded bg-primary/10 text-primary flex items-center justify-center font-bold uppercase text-[8px] shrink-0">
                  {file.type.substring(0, 3)}
                </div>
                <div className="min-w-0">
                  <p className="font-semibold text-foreground truncate">{file.name}</p>
                  <p className="text-[10px] text-muted-foreground leading-none mt-0.5">{file.type}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
