"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Mic, ArrowRight, UserCheck, AlertTriangle, ShieldCheck, Stethoscope } from "lucide-react";
import { useDoctorAi } from "@/contexts/DoctorAiContext";
import { PageHeader } from "@/components/shared/PageHeader";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/cards/GlassCard";

const CHECKED_IN_PATIENTS = [
  {
    id: "pat-rv12",
    name: "Rohan Varma",
    age: "32",
    gender: "Male",
    complaint: "Severe throbbing pain in my lower left molar. Keeping me awake at night.",
    allergies: ["Penicillin"],
    medicalHistory: ["Hypertension"],
    intakeSummary: "Patient Rohan Varma presents with severe toothache on lower left molar. Pain level 9/10, swelling present. History of Hypertension. Allergy to Penicillin.",
  },
  {
    id: "pat-kr45",
    name: "Kavitha Reddy",
    age: "45",
    gender: "Female",
    complaint: "Routine smile makeover checkup and aligner fitting assessment.",
    allergies: ["Latex"],
    medicalHistory: ["None"],
    intakeSummary: "Patient Kavitha Reddy here for clear aligners checkup. No pain reported. Allergy to Latex.",
  }
];

export default function DoctorAiDashboardPage() {
  const router = useRouter();
  const { setActivePatient, resetContext } = useDoctorAi();

  const handleStartConsultation = (patient: typeof CHECKED_IN_PATIENTS[0]) => {
    resetContext();
    setActivePatient(patient);
    router.push("/dashboard/doctor-ai/consultation");
  };

  return (
    <div className="flex flex-col gap-8">
      {/* Header */}
      <PageHeader
        title="Doctor AI Scribe Console"
        subtitle="Access checked-in patients queues and compile clinical SOAP notes via voice dictations."
        breadcrumbs={[
          { label: "Clinic", href: "/dashboard/doctor-ai" },
          { label: "Scribe Dashboard" }
        ]}
      />

      {/* Intro info box */}
      <div className="rounded-3xl border border-primary/10 bg-primary/5 p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 text-left">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 shrink-0 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
            <Mic className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-foreground">AI Medical Scribe Active</h3>
            <p className="text-xs text-muted-foreground mt-0.5 max-w-md">
              Generates speaker-separated transcripts, audits teeth coordinates, and compiles soap plans.
            </p>
          </div>
        </div>
      </div>

      {/* Checked-in patient list */}
      <div className="space-y-4 text-left">
        <h3 className="text-xs font-bold text-muted-foreground/60 uppercase tracking-widest leading-none">
          Patients Checked In Today
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CHECKED_IN_PATIENTS.map((p) => (
            <GlassCard key={p.id} padding="lg" animated className="border border-border/80 flex flex-col justify-between min-h-[220px]">
              <div>
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <span className="text-[9px] font-black bg-primary/10 text-primary px-2 py-0.5 rounded uppercase">
                      ID: {p.id}
                    </span>
                    <h4 className="text-sm font-bold text-foreground mt-1.5">{p.name}</h4>
                    <p className="text-xs text-muted-foreground">{p.age} y/o • {p.gender}</p>
                  </div>
                  
                  {p.allergies.length > 0 && (
                    <span className="inline-flex items-center gap-0.5 text-[9px] font-black uppercase text-rose-600 bg-rose-500/5 px-2.5 py-0.5 rounded border border-rose-500/10">
                      <AlertTriangle className="h-3 w-3 animate-pulse" /> Allergy
                    </span>
                  )}
                </div>

                <div className="mt-3.5 space-y-1 text-xs leading-relaxed text-muted-foreground">
                  <p><strong>Complaint:</strong> {p.complaint}</p>
                  {p.allergies.length > 0 && <p className="text-rose-500"><strong>Allergies:</strong> {p.allergies.join(", ")}</p>}
                </div>
              </div>

              <div className="border-t border-border/60 pt-4 mt-4 flex items-center justify-between">
                <span className="text-[10px] font-bold text-muted-foreground/60 flex items-center gap-1">
                  <UserCheck className="h-3.5 w-3.5 text-emerald-500" /> Checked In
                </span>
                
                <Button
                  variant="gradient"
                  size="sm"
                  onClick={() => handleStartConsultation(p)}
                  rightIcon={<ArrowRight className="h-4 w-4" />}
                >
                  Start Consult
                </Button>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </div>
  );
}
