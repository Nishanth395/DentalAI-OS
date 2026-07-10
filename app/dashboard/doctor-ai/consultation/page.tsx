"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { 
  ShieldCheck, ArrowRight, UserCheck, AlertTriangle, ShieldAlert, ArrowLeft, 
  Mic, FileText, Printer, Mail, Save, Clock, ChevronRight, CheckCircle2,
  Wand2, Trash2, Plus, Sparkles
} from "lucide-react";
import { useDoctorAi } from "@/contexts/DoctorAiContext";
import { useEmr } from "@/contexts/EmrContext";
import { PageHeader } from "@/components/shared/PageHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { GlassCard } from "@/components/cards/GlassCard";
import { VoiceRecorder } from "@/components/doctor-ai/VoiceRecorder";
import { SOAPEditor } from "@/components/doctor-ai/SOAPEditor";
import { PrescriptionEditor } from "@/components/doctor-ai/PrescriptionEditor";
import { DentalChart } from "@/components/doctor-ai/DentalChart";
import { useToast } from "@/components/ui/use-toast";

const PROCEDURES = [
  { name: "Root Canal Treatment", cost: 12000 },
  { name: "PFM Dental Crown", cost: 8500 },
  { name: "Zirconia Dental Crown", cost: 15000 },
  { name: "Composite Filling", cost: 2500 },
  { name: "Scaling & Polishing", cost: 3000 },
  { name: "Tooth Extraction", cost: 4000 },
];

export default function ConsultationWorkspacePage() {
  const router = useRouter();
  const { toast } = useToast();
  const { activeRecord, loadPatientRecord } = useEmr();
  const {
    activePatient,
    consentGranted,
    setConsentGranted,
    isRecording,
    isPaused,
    timeElapsed,
    startRecording,
    pauseRecording,
    resumeRecording,
    stopRecording,
    transcript,
    soapNotes,
    updateSOAP,
    prescriptions,
    addPrescription,
    removePrescription,
    treatmentPlan,
    addTreatmentPlanItem,
    removeTreatmentPlanItem,
    billingSuggestions,
    followUp,
    updateFollowUp,
    resetContext,
  } = useDoctorAi();

  const [activeTab, setActiveTab] = React.useState<"transcript" | "soap" | "treatment" | "prescriptions">("transcript");
  const [showConsentModal, setShowConsentModal] = React.useState(true);
  const [selectedTooth, setSelectedTooth] = React.useState<string | null>(null);
  const [selectedProcedure, setSelectedProcedure] = React.useState(PROCEDURES[0]);
  const [autoSaveState, setAutoSaveState] = React.useState<"saved" | "saving">("saved");

  // Load patient EMR records if not loaded
  React.useEffect(() => {
    if (activePatient) {
      loadPatientRecord(activePatient.id);
    }
  }, [activePatient, loadPatientRecord]);

  // Simulate auto-saving when SOAP, prescriptions, or treatment plans change
  React.useEffect(() => {
    setAutoSaveState("saving");
    const timer = setTimeout(() => {
      setAutoSaveState("saved");
    }, 800);
    return () => clearTimeout(timer);
  }, [soapNotes, prescriptions, treatmentPlan, followUp]);

  if (!activePatient) {
    return (
      <div className="flex h-[80vh] items-center justify-center p-6 text-center">
        <div>
          <h2 className="text-lg font-bold text-foreground">No Active Patient</h2>
          <p className="text-xs text-muted-foreground mt-1">Please select a checked-in patient from the console dashboard.</p>
          <Button variant="outline" size="sm" className="mt-4" asChild>
            <Link href="/dashboard/doctor-ai">Back to Dashboard</Link>
          </Button>
        </div>
      </div>
    );
  }

  const handleGrantConsent = () => {
    setConsentGranted(true);
    setShowConsentModal(false);
    toast({
      title: "Consent Logged",
      description: "Patient verbal authorization for recording has been securely logged.",
    });
  };

  const handleStopScribe = () => {
    stopRecording();
    toast({
      title: "Audio Processing Complete",
      description: "SOAP notes, prescriptions, and billing recommendations extracted successfully.",
    });
    setActiveTab("soap"); // Move to SOAP notes tab
  };

  const handleAddPlanItem = () => {
    if (!selectedTooth) {
      toast({
        variant: "error",
        title: "Tooth Selection Required",
        description: "Please click a tooth on the dental chart map first.",
      });
      return;
    }

    if (treatmentPlan.some((t) => t.tooth === selectedTooth)) {
      toast({
        variant: "error",
        title: "Duplicate Treatment",
        description: `Tooth #${selectedTooth} already has an assigned procedure in the plan.`,
      });
      return;
    }

    addTreatmentPlanItem({
      tooth: selectedTooth,
      procedure: selectedProcedure.name,
      cost: selectedProcedure.cost,
    });

    toast({
      title: "Plan Item Added",
      description: `${selectedProcedure.name} assigned to Tooth #${selectedTooth}.`,
    });
    setSelectedTooth(null);
  };

  const handleExport = (format: string) => {
    toast({
      title: `Exporting to ${format}`,
      description: "Compiling medical document with signed credentials...",
    });
  };

  const handleSaveConsultation = async () => {
    toast({
      title: "Saving Consultation...",
      description: "Syncing clinical dossier to EMR and invoicing databases.",
    });
    
    // resetContext calls POST /api/consultations internally
    await resetContext();
    
    toast({
      title: "Consultation Completed",
      description: `Case file for ${activePatient.name} updated. billing suggestions synced to front-desk.`,
    });
    router.push("/dashboard/doctor-ai");
  };

  return (
    <div className="flex flex-col gap-6 text-left">
      {/* Top action header bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border/60 pb-5">
        <div className="flex items-center gap-3">
          <Button variant="outline" size="icon-sm" asChild>
            <Link href="/dashboard/doctor-ai" aria-label="Go back to queue">
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </Button>
          <div>
            <span className="text-[10px] font-black bg-primary/10 text-primary px-2.5 py-0.5 rounded uppercase">
              Active Scribe Room
            </span>
            <h2 className="text-lg font-bold text-foreground mt-1 flex items-center gap-2">
              {activePatient.name}
              <span className="text-xs font-normal text-muted-foreground">({activePatient.age} y/o • {activePatient.gender})</span>
            </h2>
          </div>
        </div>

        {/* Global Save/Export Panel */}
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <div className="flex items-center gap-1.5 mr-2 text-[10px] font-bold text-muted-foreground/80">
            <span className={`h-2 w-2 rounded-full ${autoSaveState === "saving" ? "bg-amber-500 animate-pulse" : "bg-emerald-500"}`} />
            {autoSaveState === "saving" ? "Saving..." : "Changes Saved"}
          </div>

          <Button variant="outline" size="sm" onClick={() => handleExport("PDF")} leftIcon={<FileText className="h-4 w-4" />}>
            PDF
          </Button>
          <Button variant="outline" size="sm" onClick={() => handleExport("Print")} leftIcon={<Printer className="h-4 w-4" />}>
            Print
          </Button>
          <Button variant="outline" size="sm" onClick={() => handleExport("Email")} leftIcon={<Mail className="h-4 w-4" />}>
            Email Patient
          </Button>
          <Button variant="gradient" size="sm" onClick={handleSaveConsultation} leftIcon={<Save className="h-4 w-4" />}>
            Save to EMR
          </Button>
        </div>
      </div>

      {/* Stepper double-acting as Tab navigation */}
      <div className="rounded-2xl border border-border bg-card p-4 shadow-sm">
        <div className="grid grid-cols-4 text-center text-[10px] font-bold text-muted-foreground/60">
          <button
            onClick={() => setActiveTab("transcript")}
            className={`pb-1 text-center border-b-2 transition-colors ${activeTab === "transcript" ? "border-primary text-primary font-black" : "border-transparent hover:text-foreground"}`}
          >
            1. Scribe Dictation
          </button>
          <button
            onClick={() => setActiveTab("soap")}
            className={`pb-1 text-center border-b-2 transition-colors ${activeTab === "soap" ? "border-primary text-primary font-black" : "border-transparent hover:text-foreground"}`}
          >
            2. SOAP Editor
          </button>
          <button
            onClick={() => setActiveTab("prescriptions")}
            className={`pb-1 text-center border-b-2 transition-colors ${activeTab === "prescriptions" ? "border-primary text-primary font-black" : "border-transparent hover:text-foreground"}`}
          >
            3. Prescription Pad
          </button>
          <button
            onClick={() => setActiveTab("treatment")}
            className={`pb-1 text-center border-b-2 transition-colors ${activeTab === "treatment" ? "border-primary text-primary font-black" : "border-transparent hover:text-foreground"}`}
          >
            4. Dental Planner
          </button>
        </div>
      </div>

      {/* Main workspace layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* LEFT COLUMN: Main Console Tabs */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          
          {/* TAB 1: Scribe & Live Dialogue */}
          {activeTab === "transcript" && (
            <div className="space-y-6">
              {!consentGranted ? (
                <GlassCard padding="lg" className="border border-amber-500/20 bg-amber-500/5 flex flex-col items-center text-center space-y-4 py-8">
                  <ShieldAlert className="h-12 w-12 text-amber-500 animate-bounce" />
                  <h4 className="text-sm font-bold text-foreground">Patient Voice Recording Consent Required</h4>
                  <p className="text-xs text-muted-foreground max-w-sm leading-relaxed">
                    HIPAA guidelines mandate clinical recording requires explicit verbal or signed patient authorization.
                  </p>
                  <Button variant="gradient" size="sm" onClick={handleGrantConsent}>
                    Grant Consent & Open Recorder
                  </Button>
                </GlassCard>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                  
                  {/* Recorder Panel */}
                  <div className="md:col-span-5">
                    <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-4 flex items-center gap-3 text-xs mb-4">
                      <ShieldCheck className="h-5 w-5 text-emerald-500 shrink-0" />
                      <span className="font-semibold text-emerald-600 dark:text-emerald-400">Consent Logged: Verbal auth active</span>
                    </div>

                    <VoiceRecorder
                      isRecording={isRecording}
                      isPaused={isPaused}
                      timeElapsed={timeElapsed}
                      onStart={startRecording}
                      onPause={pauseRecording}
                      onResume={resumeRecording}
                      onStop={handleStopScribe}
                    />
                  </div>

                  {/* Speaker-separated transcripts panel */}
                  <div className="md:col-span-7 rounded-2xl border border-border bg-card p-5 shadow-sm space-y-4 flex flex-col justify-between min-h-[310px]">
                    <div className="flex items-center justify-between border-b border-border/60 pb-3">
                      <div>
                        <h4 className="text-xs font-bold text-foreground uppercase tracking-wide">Live Dialogue Stream</h4>
                        <p className="text-[10px] text-muted-foreground mt-0.5">Speaker-separated transcription processor</p>
                      </div>
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[9px] font-black uppercase text-primary bg-primary/10">
                        Accuracy: 98%
                      </span>
                    </div>

                    <div className="space-y-3.5 max-h-[220px] overflow-y-auto pr-1">
                      {transcript.length === 0 ? (
                        <p className="text-xs text-muted-foreground italic text-center py-12">
                          {isRecording ? "Listening for conversation dialogue..." : "Scribe is idle. Start recording to stream transcript."}
                        </p>
                      ) : (
                        transcript.map((line, idx) => (
                          <div key={idx} className={`flex gap-2.5 text-xs ${line.speaker === "Doctor" ? "flex-row" : "flex-row-reverse"}`}>
                            <div className={`h-6 w-6 shrink-0 rounded-lg flex items-center justify-center font-bold text-[9px] ${
                              line.speaker === "Doctor"
                                ? "bg-primary/10 text-primary border border-primary/20"
                                : "bg-teal-500/10 text-teal-600 border border-teal-500/20"
                            }`}>
                              {line.speaker === "Doctor" ? "DR" : "PT"}
                            </div>
                            <div className="max-w-[80%] text-left space-y-0.5">
                              <div className="flex items-center gap-1.5 justify-between">
                                <span className="font-bold text-[9px] uppercase text-muted-foreground">{line.speaker}</span>
                                <span className="text-[8px] text-muted-foreground/50">{line.timestamp}</span>
                              </div>
                              <div className="rounded-xl border border-border bg-muted/10 p-2.5 leading-relaxed text-foreground shadow-sm">
                                {line.text}
                              </div>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>

                </div>
              )}
            </div>
          )}

          {/* TAB 2: SOAP Editor */}
          {activeTab === "soap" && (
            <div className="space-y-4">
              <div className="rounded-2xl border border-primary/10 bg-primary/5 p-4 flex items-center justify-between text-xs gap-4">
                <div className="flex items-center gap-2">
                  <Wand2 className="h-4.5 w-4.5 text-primary shrink-0 animate-pulse" />
                  <p className="text-muted-foreground font-medium">
                    AI has pre-populated these notes based on the live speech transcript. You can edit any details.
                  </p>
                </div>
              </div>

              <div className="rounded-3xl border border-border bg-card p-5 shadow-glass-md">
                <SOAPEditor notes={soapNotes} onChange={updateSOAP} />
              </div>
            </div>
          )}

          {/* TAB 3: Prescriptions */}
          {activeTab === "prescriptions" && (
            <div className="rounded-3xl border border-border bg-card p-5 shadow-glass-md">
              <PrescriptionEditor
                items={prescriptions}
                onAdd={addPrescription}
                onRemove={removePrescription}
              />
            </div>
          )}

          {/* TAB 4: Dental Planner */}
          {activeTab === "treatment" && (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
              {/* Dental chart */}
              <div className="md:col-span-7 space-y-4">
                <DentalChart
                  selectedTooth={selectedTooth}
                  onToothSelect={(tooth) => setSelectedTooth(tooth)}
                  completedTeeth={treatmentPlan.map((t) => t.tooth)}
                />

                {selectedTooth && (
                  <div className="rounded-2xl border border-primary/20 bg-primary/5 p-4 space-y-3">
                    <h4 className="text-xs font-bold text-foreground uppercase tracking-wide">
                      Assign Treatment to Tooth #{selectedTooth}
                    </h4>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-end">
                      <div className="flex flex-col gap-1">
                        <label className="text-[10px] font-bold text-muted-foreground">Select Procedure</label>
                        <select
                          value={JSON.stringify(selectedProcedure)}
                          onChange={(e) => setSelectedProcedure(JSON.parse(e.target.value))}
                          className="flex h-9 w-full rounded-lg border border-input bg-background px-3 py-1 text-xs shadow-sm focus:outline-none focus:ring-1 focus:ring-primary"
                        >
                          {PROCEDURES.map((p, i) => (
                            <option key={i} value={JSON.stringify(p)}>
                              {p.name} (₹{p.cost})
                            </option>
                          ))}
                        </select>
                      </div>
                      
                      <Button variant="gradient" size="sm" className="w-full h-9" onClick={handleAddPlanItem}>
                        Add to Treatment Plan
                      </Button>
                    </div>
                  </div>
                )}
              </div>

              {/* Treatment roadmap list */}
              <div className="md:col-span-5">
                <div className="rounded-2xl border border-border bg-card p-5 shadow-sm space-y-4">
                  <div className="flex items-center justify-between border-b border-border/60 pb-3">
                    <div>
                      <h4 className="text-xs font-bold text-foreground uppercase tracking-wide">Current Roadmap</h4>
                      <p className="text-[10px] text-muted-foreground mt-0.5">Assigned procedures list</p>
                    </div>
                    <span className="text-[10px] font-black bg-primary/10 text-primary px-2 py-0.5 rounded">
                      {treatmentPlan.length} Items
                    </span>
                  </div>

                  {treatmentPlan.length === 0 ? (
                    <p className="text-xs text-muted-foreground italic text-center py-6">
                      No procedures assigned. Click a tooth on the dental chart to assign one.
                    </p>
                  ) : (
                    <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
                      {treatmentPlan.map((item, idx) => (
                        <div key={idx} className="flex items-center justify-between rounded-xl border border-border bg-card p-2 text-xs">
                          <div className="flex items-center gap-2 min-w-0">
                            <div className="h-6 w-6 rounded bg-teal-500/10 text-teal-600 flex items-center justify-center font-bold text-[8px] font-mono shrink-0">
                              #{item.tooth}
                            </div>
                            <div className="min-w-0">
                              <p className="font-semibold text-foreground truncate">{item.procedure}</p>
                              <p className="text-[9px] text-muted-foreground">₹{item.cost}</p>
                            </div>
                          </div>

                          <Button
                            variant="ghost"
                            size="icon-sm"
                            onClick={() => removeTreatmentPlanItem(item.tooth)}
                            className="text-muted-foreground hover:text-red-500 shrink-0"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

        </div>

        {/* RIGHT COLUMN: Patient Summary Sidebar */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          
          {/* Demographics & Allergies */}
          <GlassCard padding="lg" className="border border-border/80 space-y-4">
            <div>
              <h3 className="text-sm font-bold text-foreground uppercase tracking-wide">Intake Summary</h3>
              <p className="text-[10px] text-muted-foreground mt-0.5">Pre-visit symptoms checklist</p>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs leading-normal">
              <div>
                <p className="font-bold text-muted-foreground/60 uppercase text-[9px]">Demographics</p>
                <p className="font-semibold text-foreground mt-0.5">{activePatient.name}</p>
                <p className="text-muted-foreground">{activePatient.age} y/o • {activePatient.gender}</p>
              </div>

              <div>
                <p className="font-bold text-muted-foreground/60 uppercase text-[9px]">Chief Complaint</p>
                <p className="font-medium text-foreground mt-0.5">{activePatient.complaint}</p>
              </div>
            </div>

            {activePatient.allergies.length > 0 && (
              <div className="rounded-xl border border-rose-500/20 bg-rose-500/5 p-3 text-xs">
                <p className="font-bold text-rose-600 flex items-center gap-1">
                  <AlertTriangle className="h-3.5 w-3.5 shrink-0" /> Drug Allergies:
                </p>
                <p className="font-semibold text-rose-700 dark:text-rose-400 mt-0.5">{activePatient.allergies.join(", ")}</p>
              </div>
            )}

            <div className="border-t border-border/60 pt-3 space-y-1.5">
              <h4 className="text-[10px] font-bold text-muted-foreground/60 uppercase tracking-widest">AI Intake Narrative</h4>
              <p className="text-xs text-foreground leading-relaxed italic bg-muted/20 border border-border/40 rounded-xl p-3">
                &ldquo;{activePatient.intakeSummary}&rdquo;
              </p>
            </div>
          </GlassCard>

          {/* AI Clinical Scribe Extraction Status */}
          <div className="rounded-2xl border border-border bg-card p-5 shadow-sm space-y-3.5">
            <div className="flex items-center gap-2 border-b border-border/60 pb-3">
              <Sparkles className="h-4.5 w-4.5 text-primary shrink-0" />
              <div>
                <h4 className="text-xs font-bold text-foreground uppercase tracking-wide">AI Scribe Extraction</h4>
                <p className="text-[9px] text-muted-foreground mt-0.5">Clinical parsing monitor status</p>
              </div>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between items-center py-1">
                <span className="text-muted-foreground">Recorder State:</span>
                <span className={`font-bold ${isRecording ? "text-red-500 animate-pulse" : "text-foreground"}`}>
                  {isRecording ? "Listening..." : "Idle"}
                </span>
              </div>
              <div className="flex justify-between items-center py-1">
                <span className="text-muted-foreground">SOAP Extraction:</span>
                <span className="font-bold text-foreground">
                  {soapNotes.subjective ? "Ready" : "Waiting for Audio"}
                </span>
              </div>
              <div className="flex justify-between items-center py-1">
                <span className="text-muted-foreground">Prescriptions Drafted:</span>
                <span className="font-bold text-foreground">{prescriptions.length} items</span>
              </div>
              <div className="flex justify-between items-center py-1">
                <span className="text-muted-foreground">ADA Billing Coding:</span>
                <span className="font-bold text-foreground">{billingSuggestions.length} codes</span>
              </div>
            </div>
          </div>

          {/* EMR Visit History Timeline */}
          <div className="rounded-2xl border border-border bg-card p-5 shadow-sm space-y-4">
            <div>
              <h4 className="text-xs font-bold text-foreground uppercase tracking-wide">Clinical EMR Timeline</h4>
              <p className="text-[9px] text-muted-foreground mt-0.5">Previous treatment history logs</p>
            </div>

            {activeRecord?.visits && activeRecord.visits.length > 0 ? (
              <div className="space-y-4 relative before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-border">
                {activeRecord.visits.slice(0, 3).map((v, i) => (
                  <div key={i} className="flex gap-3 text-xs items-start relative pl-6">
                    <span className="absolute left-[3px] top-[3px] h-2 w-2 rounded-full bg-primary" />
                    <div className="space-y-0.5 text-left">
                      <p className="font-mono text-[9px] text-muted-foreground/60">{v.date}</p>
                      <p className="font-bold text-foreground">{v.diagnosis}</p>
                      <p className="text-[10px] text-muted-foreground">{v.doctor}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-muted-foreground italic">No previous EMR visits recorded.</p>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
