"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowLeft, Image as ImageIcon, Sparkles, FileImage, Download } from "lucide-react";
import { useEmr } from "@/contexts/EmrContext";
import { PatientHeader } from "@/components/emr/PatientHeader";
import { Button } from "@/components/ui/button";

export default function EMRImagesPage() {
  const { activeRecord } = useEmr();
  const [selectedScan, setSelectedScan] = React.useState<string | null>(null);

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

  const scans = activeRecord.documents.filter(
    (d) => d.type === "x-ray" || d.type === "opg" || d.type === "cbct" || d.type === "photo"
  );

  return (
    <div className="flex flex-col gap-6">
      {/* Patient header */}
      <PatientHeader demographics={activeRecord.demographics} />

      <div className="rounded-3xl border border-border bg-card p-6 shadow-glass-md text-left space-y-6">
        <div>
          <h3 className="text-sm font-bold text-foreground uppercase tracking-wide">Radiography & Diagnostic Image Gallery</h3>
          <p className="text-xs text-muted-foreground mt-0.5">X-rays, panoramic OPGs, CBCT scans and intraoral photos archives</p>
        </div>

        {scans.length === 0 ? (
          <p className="text-xs text-muted-foreground italic text-center py-6">No clinical scans uploaded yet.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {scans.map((scan) => (
              <div
                key={scan.id}
                onClick={() => setSelectedScan(scan.name)}
                className="rounded-2xl border border-border bg-card p-4 hover:border-primary/20 transition-all cursor-pointer space-y-3 shadow-sm hover:shadow-md flex flex-col justify-between"
              >
                <div className="h-36 rounded-xl bg-muted/60 border border-border flex items-center justify-center text-muted-foreground flex-col gap-1.5 overflow-hidden relative">
                  <FileImage className="h-10 w-10 text-muted-foreground/40" />
                  <span className="text-[10px] font-black uppercase text-foreground leading-none">{scan.type} scan</span>
                </div>
                
                <div className="flex justify-between items-center text-xs">
                  <div className="min-w-0 pr-2">
                    <p className="font-semibold text-foreground truncate">{scan.name}</p>
                    <p className="text-[10px] text-muted-foreground mt-0.5">{scan.size} • {scan.date}</p>
                  </div>
                  <button className="text-muted-foreground hover:text-primary transition-colors p-1.5 cursor-pointer shrink-0">
                    <Download className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox popover */}
      {selectedScan && (
        <div
          onClick={() => setSelectedScan(null)}
          className="fixed inset-0 bg-background/80 backdrop-blur-md z-[100] flex items-center justify-center p-6 cursor-pointer"
        >
          <div className="max-w-xl w-full bg-card border border-border rounded-3xl p-6 shadow-2xl text-center space-y-4">
            <h4 className="text-sm font-black text-foreground">{selectedScan}</h4>
            <div className="h-64 rounded-2xl bg-muted/40 border border-border/80 flex items-center justify-center text-xs text-muted-foreground">
              [ High Resolution Diagnostic Image View Placeholder ]
            </div>
            <p className="text-[10px] text-muted-foreground">Click anywhere to close this view.</p>
          </div>
        </div>
      )}
    </div>
  );
}
