"use client";

import * as React from "react";
import { Clock, User, FileText, ChevronDown, CheckCircle2, DollarSign, Download, Mic, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import type { EMRVisit } from "@/contexts/EmrContext";

interface VisitTimelineProps {
  visits: EMRVisit[];
}

export function VisitTimeline({ visits }: VisitTimelineProps) {
  const [expandedVisit, setExpandedVisit] = React.useState<string | null>(null);

  if (visits.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-border p-12 text-center text-xs text-muted-foreground">
        No visit logs recorded in the electronic medical file yet.
      </div>
    );
  }

  const toggleExpand = (id: string) => {
    setExpandedVisit((prev) => (prev === id ? null : id));
  };

  return (
    <div className="relative text-left">
      {/* Vertical line indicator */}
      <div className="absolute left-4.5 top-2 bottom-2 w-px bg-border z-0" aria-hidden="true" />

      <div className="flex flex-col gap-6 relative z-10">
        {visits.map((visit) => {
          const isExpanded = expandedVisit === visit.id;
          
          return (
            <div key={visit.id} className="flex gap-4 items-start">
              {/* Timeline marker node */}
              <button
                onClick={() => toggleExpand(visit.id)}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border-2 border-border bg-background shadow-sm hover:border-primary/40 hover:text-primary z-10 transition-all cursor-pointer"
              >
                <Clock className="h-4.5 w-4.5 text-muted-foreground" />
              </button>

              {/* Timeline content details */}
              <div className="flex-grow min-w-0 bg-card border border-border rounded-2xl p-5 hover:border-primary/10 transition-colors shadow-sm">
                <div
                  className="flex items-start justify-between gap-4 cursor-pointer select-none"
                  onClick={() => toggleExpand(visit.id)}
                >
                  <div>
                    <span className="text-[10px] font-bold text-muted-foreground/60 uppercase">{visit.date}</span>
                    <h3 className="text-sm font-bold text-foreground mt-0.5">{visit.diagnosis}</h3>
                    <p className="text-xs text-muted-foreground mt-0.5">Clinician: {visit.doctor}</p>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className={cn(
                      "text-[9px] font-black uppercase px-2 py-0.5 rounded border shadow-sm",
                      visit.invoice.status === "paid"
                        ? "bg-green-500/10 text-green-600 border-green-200"
                        : "bg-amber-500/10 text-amber-600 border-amber-200"
                    )}>
                      ₹{visit.invoice.amount} • {visit.invoice.status}
                    </span>
                    <ChevronDown className={cn("h-4 w-4 text-muted-foreground transition-transform duration-200", isExpanded && "rotate-180")} />
                  </div>
                </div>

                {/* Expanded Details section */}
                {isExpanded && (
                  <div className="border-t border-border/60 mt-4 pt-4 space-y-4 text-xs animate-fade-in">
                    
                    {/* SOAP section */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="p-3 bg-muted/20 border border-border/40 rounded-xl">
                        <p className="font-bold text-foreground">Subjective (S)</p>
                        <p className="text-muted-foreground mt-1 leading-relaxed">{visit.soapNotes.subjective}</p>
                      </div>
                      <div className="p-3 bg-muted/20 border border-border/40 rounded-xl">
                        <p className="font-bold text-foreground">Objective (O)</p>
                        <p className="text-muted-foreground mt-1 leading-relaxed">{visit.soapNotes.objective}</p>
                      </div>
                      <div className="p-3 bg-muted/20 border border-border/40 rounded-xl">
                        <p className="font-bold text-foreground">Assessment (A)</p>
                        <p className="text-muted-foreground mt-1 leading-relaxed">{visit.soapNotes.assessment}</p>
                      </div>
                      <div className="p-3 bg-muted/20 border border-border/40 rounded-xl">
                        <p className="font-bold text-foreground">Plan (P)</p>
                        <p className="text-muted-foreground mt-1 leading-relaxed">{visit.soapNotes.plan}</p>
                      </div>
                    </div>

                    {/* Prescriptions and treatments rows */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Prescriptions */}
                      {visit.prescriptions.length > 0 && (
                        <div className="space-y-2">
                          <p className="font-bold text-foreground uppercase tracking-wider text-[10px]">Dispensed Medications</p>
                          <div className="space-y-1 text-muted-foreground leading-normal">
                            {visit.prescriptions.map((p, i) => (
                              <p key={i}>💊 {p.medicine} ({p.dose}) — {p.dur}</p>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Treatments */}
                      {visit.treatments.length > 0 && (
                        <div className="space-y-2">
                          <p className="font-bold text-foreground uppercase tracking-wider text-[10px]">Delivered Treatments</p>
                          <div className="space-y-1 text-muted-foreground leading-normal">
                            {visit.treatments.map((t, i) => (
                              <p key={i}>🦷 Tooth #{t.tooth}: {t.procedure} (₹{t.cost})</p>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Attachments */}
                    {visit.attachments.length > 0 && (
                      <div className="space-y-2 border-t border-border/40 pt-3">
                        <p className="font-bold text-foreground uppercase tracking-wider text-[10px]">Clinical Attachments</p>
                        <div className="flex flex-wrap gap-2">
                          {visit.attachments.map((file, i) => (
                            <div key={i} className="flex items-center gap-2 border border-border rounded-lg p-2 bg-muted/20 text-[10px]">
                              <span className="bg-primary/10 text-primary font-bold px-1.5 py-0.5 rounded text-[8px] uppercase">
                                {file.type}
                              </span>
                              <span className="font-semibold text-foreground">{file.name}</span>
                              <button className="text-muted-foreground hover:text-primary transition-colors cursor-pointer ml-1">
                                <Download className="h-3 w-3" />
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Scribe transcript log */}
                    {visit.transcript && (
                      <div className="space-y-2 border-t border-border/40 pt-3">
                        <p className="font-bold text-foreground uppercase tracking-wider text-[10px] flex items-center gap-1">
                          <Mic className="h-3.5 w-3.5 text-primary animate-pulse" /> Scribe Audio Dialogue Transcript
                        </p>
                        <p className="text-muted-foreground/80 leading-relaxed bg-muted/30 p-3 rounded-xl border border-border/40 italic">
                          &ldquo;{visit.transcript}&rdquo;
                        </p>
                      </div>
                    )}

                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
