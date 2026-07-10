"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowLeft, FileText, Trash2, ShieldCheck, Download, Plus } from "lucide-react";
import { useEmr } from "@/contexts/EmrContext";
import { PatientHeader } from "@/components/emr/PatientHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/use-toast";

export default function EMRDocumentsPage() {
  const { toast } = useToast();
  const { activeRecord, addDocument, removeDocument } = useEmr();
  const [docName, setDocName] = React.useState("");
  const [docType, setDocType] = React.useState<"x-ray" | "cbct" | "opg" | "pdf" | "insurance">("pdf");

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

  const handleAddDoc = () => {
    if (!docName) return;
    addDocument({
      name: docName.endsWith(".pdf") ? docName : `${docName}.pdf`,
      type: docType,
      date: new Date().toLocaleDateString([], { dateStyle: "short" }),
      size: "1.4 MB",
      url: `/docs/${docName}.pdf`
    });

    toast({
      title: "Document Uploaded",
      description: `${docName} saved to active clinical files catalog.`,
    });
    setDocName("");
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Patient header */}
      <PatientHeader demographics={activeRecord.demographics} />

      <div className="rounded-3xl border border-border bg-card p-6 shadow-glass-md text-left space-y-6">
        <div>
          <h3 className="text-sm font-bold text-foreground uppercase tracking-wide">Clinical Documents Catalog</h3>
          <p className="text-xs text-muted-foreground mt-0.5">Insurance policies, digital scans and medical sheets repository</p>
        </div>

        {/* Upload form */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 items-end bg-muted/20 border border-border/60 p-4 rounded-2xl">
          <div className="sm:col-span-2">
            <Input
              label="Document Name"
              placeholder="e.g. Health Declaration Form"
              value={docName}
              onChange={(e) => setDocName(e.target.value)}
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-foreground">Type</label>
            <select
              value={docType}
              onChange={(e) => setDocType(e.target.value as any)}
              className="flex h-10 w-full rounded-xl border border-input bg-background px-3 py-1 text-xs shadow-sm focus:outline-none focus:ring-1 focus:ring-primary"
            >
              <option value="pdf">Clinical Form (PDF)</option>
              <option value="insurance">Insurance Sheet</option>
              <option value="opg">OPG Panoramic Scan</option>
              <option value="cbct">CBCT 3D Scan</option>
            </select>
          </div>
          <Button variant="gradient" className="w-full" onClick={handleAddDoc} disabled={!docName}>
            Add Document
          </Button>
        </div>

        {/* List of files */}
        {activeRecord.documents.length === 0 ? (
          <p className="text-xs text-muted-foreground italic text-center py-6">No documents saved.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {activeRecord.documents.map((file) => (
              <div
                key={file.id}
                className="flex items-center justify-between rounded-xl border border-border bg-card p-3.5 text-xs hover:border-primary/10 transition-colors"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="h-8 w-8 shrink-0 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-bold uppercase text-[9px]">
                    {file.type.substring(0, 3)}
                  </div>
                  <div className="min-w-0">
                    <p className="font-semibold text-foreground truncate">{file.name}</p>
                    <p className="text-[10px] text-muted-foreground">{file.size} • {file.date}</p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button className="text-muted-foreground hover:text-primary transition-colors p-1.5 cursor-pointer">
                    <Download className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => removeDocument(file.id)}
                    className="text-muted-foreground hover:text-red-500 transition-colors p-1.5 cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
