"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle, Clock, ShieldCheck, PenTool } from "lucide-react";
import { useEmr } from "@/contexts/EmrContext";
import { PatientHeader } from "@/components/emr/PatientHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/use-toast";

export default function EMRConsentPage() {
  const { toast } = useToast();
  const { activeRecord, updateConsent } = useEmr();
  const [selectedConsent, setSelectedConsent] = React.useState<string | null>(null);
  const [signature, setSignature] = React.useState("");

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

  const handleSignConsent = () => {
    if (!selectedConsent || !signature) return;
    updateConsent(selectedConsent, true, signature);
    toast({
      title: "Consent Signed",
      description: "Digital signature successfully verified and logged.",
    });
    setSignature("");
    setSelectedConsent(null);
  };

  return (
    <div className="flex flex-col gap-6 text-left">
      {/* Patient header */}
      <PatientHeader demographics={activeRecord.demographics} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Consent list */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          <div className="rounded-3xl border border-border bg-card p-6 shadow-glass-md space-y-4">
            <div>
              <h3 className="text-sm font-bold text-foreground uppercase tracking-wide font-black">Clinical Consent Forms</h3>
              <p className="text-xs text-muted-foreground mt-0.5 font-medium">Verify patient legal authorizations</p>
            </div>

            <div className="space-y-3">
              {activeRecord.consents.map((c) => (
                <div
                  key={c.id}
                  className="rounded-2xl border border-border bg-card p-5 shadow-sm space-y-3 hover:border-primary/15 transition-all"
                >
                  <div className="flex justify-between items-start gap-4">
                    <div>
                      <h4 className="text-sm font-bold text-foreground leading-tight">{c.title}</h4>
                      <p className="text-xs text-muted-foreground/80 mt-1 leading-relaxed">{c.description}</p>
                    </div>

                    <span className={`inline-flex items-center gap-1 text-[9px] font-black uppercase px-2.5 py-0.5 rounded-full border shrink-0 ${
                      c.signed
                        ? "bg-green-500/10 text-green-600 border-green-200"
                        : "bg-amber-500/10 text-amber-600 border-amber-200 animate-pulse"
                    }`}>
                      {c.signed ? "Signed" : "Pending Sign"}
                    </span>
                  </div>

                  {c.signed ? (
                    <div className="border-t border-border/60 pt-3 text-[10px] text-muted-foreground/60 flex justify-between items-center font-bold">
                      <span>✓ Signed Date: {c.signedDate}</span>
                      <span>Verified: {c.signatureText}</span>
                    </div>
                  ) : (
                    <div className="border-t border-border/60 pt-3 flex justify-end">
                      <Button
                        variant="gradient"
                        size="xs"
                        onClick={() => setSelectedConsent(c.id)}
                        leftIcon={<PenTool className="h-3.5 w-3.5" />}
                      >
                        Sign Form
                      </Button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Signature pad modal */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          {selectedConsent && (
            <div className="rounded-3xl border border-primary/20 bg-primary/5 p-6 shadow-sm space-y-4">
              <h4 className="text-xs font-bold text-foreground uppercase tracking-wide flex items-center gap-1.5">
                <PenTool className="h-4.5 w-4.5 text-primary" /> Sign Authorized Document
              </h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Type your full legal name below to authorize and digitally stamp your consent.
              </p>

              <div className="space-y-4">
                <Input
                  label="Legal Signature Verification"
                  placeholder="e.g. Rohan Varma"
                  value={signature}
                  onChange={(e) => setSignature(e.target.value)}
                  required
                />

                <div className="h-28 rounded-2xl bg-card border border-border/80 flex items-center justify-center text-xs text-muted-foreground font-mono italic">
                  {signature ? signature : "[ Draw Signature on touch devices ]"}
                </div>

                <div className="flex gap-2">
                  <Button variant="outline" className="flex-1" size="sm" onClick={() => setSelectedConsent(null)}>
                    Cancel
                  </Button>
                  <Button variant="gradient" className="flex-1" size="sm" onClick={handleSignConsent} disabled={!signature}>
                    Confirm Signature
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
