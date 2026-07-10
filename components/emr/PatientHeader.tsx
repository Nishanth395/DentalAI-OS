"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { User, AlertTriangle, Shield, Phone, FileText, HeartPulse, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import type { EMRDemographics } from "@/contexts/EmrContext";

interface PatientHeaderProps {
  demographics: EMRDemographics;
}

export function PatientHeader({ demographics }: PatientHeaderProps) {
  const pathname = usePathname();

  const navigation = [
    { label: "Profile", href: "/dashboard/emr/patient" },
    { label: "Clinical History", href: "/dashboard/emr/history" },
    { label: "Timeline", href: "/dashboard/emr/timeline" },
    { label: "Scan Gallery", href: "/dashboard/emr/images" },
    { label: "Prescriptions", href: "/dashboard/emr/prescriptions" },
    { label: "Roadmaps", href: "/dashboard/emr/treatment-plan" },
    { label: "Consents", href: "/dashboard/emr/consent" },
    { label: "Analytics", href: "/dashboard/emr/reports" },
    { label: "Documents", href: "/dashboard/emr/documents" }
  ];

  return (
    <div className="rounded-3xl border border-border bg-card shadow-glass-md p-6 space-y-6 text-left shrink-0">
      {/* Top Banner Row */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
        <div className="flex items-center gap-4">
          <div className="h-14 w-14 rounded-2xl bg-gradient-primary text-white flex items-center justify-center font-black text-lg shadow-sm">
            {demographics.photo || "PT"}
          </div>

          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-lg font-black text-foreground">{demographics.name}</h2>
              <span className="bg-primary/10 text-primary text-[9px] font-black uppercase px-2 py-0.5 rounded border border-primary/15">
                ID: {demographics.id}
              </span>
            </div>
            
            <p className="text-xs text-muted-foreground mt-1 font-semibold">
              {demographics.age} years old • {demographics.gender} • Blood Group: {demographics.bloodGroup}
            </p>
          </div>
        </div>

        {/* Medical alerts flags */}
        <div className="flex flex-wrap gap-2">
          {demographics.alerts.map((alert, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-1 text-[9px] font-black uppercase bg-rose-500/10 text-rose-600 dark:text-rose-400 px-2.5 py-0.5 rounded-full border border-rose-500/20"
            >
              <AlertTriangle className="h-3 w-3 shrink-0" /> {alert}
            </span>
          ))}
          <span className="inline-flex items-center gap-1 text-[9px] font-black uppercase bg-teal-500/10 text-teal-600 dark:text-teal-400 px-2.5 py-0.5 rounded-full border border-teal-500/20">
            <Shield className="h-3 w-3 shrink-0" /> Verified EHR
          </span>
        </div>
      </div>

      {/* Emergency contact quick row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs bg-muted/20 border border-border/60 p-4 rounded-2xl">
        <div className="flex items-center gap-2">
          <Phone className="h-4 w-4 text-primary shrink-0" />
          <p className="text-muted-foreground">
            <strong>Emergency Contact:</strong> {demographics.emergencyContact.name} ({demographics.emergencyContact.relation}) •{" "}
            <span className="text-foreground font-semibold">{demographics.emergencyContact.phone}</span>
          </p>
        </div>

        <div className="flex items-center gap-2">
          <FileText className="h-4 w-4 text-teal-600 shrink-0" />
          <p className="text-muted-foreground">
            <strong>Insurance Provider:</strong> {demographics.insurance.provider} • Policy:{" "}
            <span className="text-foreground font-semibold">{demographics.insurance.policyNumber}</span>
          </p>
        </div>
      </div>

      {/* Sub tabs navigation */}
      <div className="border-t border-border/60 pt-4 flex gap-1.5 overflow-x-auto pb-1 scrollbar-thin">
        {navigation.map((tab) => {
          const isActive = pathname === tab.href;
          return (
            <Link
              key={tab.label}
              href={tab.href}
              className={cn(
                "text-[10px] font-black uppercase tracking-wider px-3.5 py-2 rounded-xl transition-all duration-200 shrink-0 select-none",
                isActive
                  ? "bg-primary text-white shadow-sm"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              {tab.label}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
