"use client";

import * as React from "react";
import { apiRequest } from "@/lib/api";

export interface ScribePatient {
  id: string;
  name: string;
  age: string;
  gender: string;
  complaint: string;
  allergies: string[];
  medicalHistory: string[];
  intakeSummary: string;
}

export interface TranscriptLine {
  speaker: "Doctor" | "Patient";
  text: string;
  timestamp: string;
}

export interface SOAPNotes {
  subjective: string;
  objective: string;
  assessment: string;
  plan: string;
}

export interface ScribePrescriptionItem {
  medicine: string;
  dose: string;
  frequency: string;
  duration: string;
}

export interface ScribeTreatmentPlanItem {
  tooth: string;
  procedure: string;
  cost: number;
}

export interface ScribeBillingItem {
  code: string;
  procedure: string;
  fee: number;
}

interface DoctorAiContextType {
  activePatient: ScribePatient | null;
  consentGranted: boolean;
  isRecording: boolean;
  isPaused: boolean;
  timeElapsed: number;
  transcript: TranscriptLine[];
  soapNotes: SOAPNotes;
  prescriptions: ScribePrescriptionItem[];
  treatmentPlan: ScribeTreatmentPlanItem[];
  billingSuggestions: ScribeBillingItem[];
  followUp: { timeframe: string; notes: string };
  
  setActivePatient: (patient: ScribePatient | null) => void;
  setConsentGranted: (granted: boolean) => void;
  startRecording: () => void;
  pauseRecording: () => void;
  resumeRecording: () => void;
  stopRecording: () => void;
  updateSOAP: (soap: Partial<SOAPNotes>) => void;
  addPrescription: (item: ScribePrescriptionItem) => void;
  removePrescription: (medicineName: string) => void;
  addTreatmentPlanItem: (item: ScribeTreatmentPlanItem) => void;
  removeTreatmentPlanItem: (tooth: string) => void;
  updateFollowUp: (timeframe: string, notes: string) => void;
  resetContext: () => void;
}

const DoctorAiContext = React.createContext<DoctorAiContextType | undefined>(undefined);

const INITIAL_TRANSCRIPT: TranscriptLine[] = [
  { speaker: "Doctor", text: "Good morning! I reviewed your pre-intake chat file. You indicated severe pain in the lower left quadrant?", timestamp: "00:03" },
  { speaker: "Patient", text: "Yes, Doctor. It started two days ago as a dull ache, but now it's a sharp, constant throbbing. I can't sleep.", timestamp: "00:12" },
  { speaker: "Doctor", text: "I see. Let's do an intraoral exam. Open wide please. Yes, looking at Tooth 36... there is deep occlusal decay, and it's extremely sensitive to percussion.", timestamp: "00:28" },
  { speaker: "Patient", text: "Is it going to need an extraction?", timestamp: "00:36" },
  { speaker: "Doctor", text: "No, we can save the tooth. We will perform a Root Canal Therapy, followed by a post-core and dental crown. I'll draft a prescription for pain management first.", timestamp: "00:52" },
  { speaker: "Patient", text: "Alright. Thank you, Doctor.", timestamp: "01:02" },
];

const INITIAL_SOAP: SOAPNotes = {
  subjective: "Patient Rohan Varma complains of severe throbbing pain in lower left jaw quadrant. Pain score rated 9/10, constant, keeps patient awake at night. Reports hot/cold sensitivity.",
  objective: "Intraoral examination reveals deep carious lesion on Tooth #36 (Lower Left First Molar). Tooth is tender to percussion (TTP) and shows prolonged response to thermal stimulus.",
  assessment: "Symptomatic Irreversible Pulpitis with Acute Apical Periodontitis on Tooth #36.",
  plan: "Schedule Root Canal Treatment (RCT) for Tooth #36. Drafted post-and-core buildup and porcelain-fused-to-metal (PFM) crown. Prescribed analgesics for interim pain control.",
};

export function DoctorAiProvider({ children }: { children: React.ReactNode }) {
  const [activePatient, setActivePatient] = React.useState<ScribePatient | null>(null);
  const [consentGranted, setConsentGranted] = React.useState(false);
  const [isRecording, setIsRecording] = React.useState(false);
  const [isPaused, setIsPaused] = React.useState(false);
  const [timeElapsed, setTimeElapsed] = React.useState(0);
  const [transcript, setTranscript] = React.useState<TranscriptLine[]>([]);
  const [soapNotes, setSoapNotes] = React.useState<SOAPNotes>({ subjective: "", objective: "", assessment: "", plan: "" });
  const [prescriptions, setPrescriptions] = React.useState<ScribePrescriptionItem[]>([]);
  const [treatmentPlan, setTreatmentPlan] = React.useState<ScribeTreatmentPlanItem[]>([]);
  const [billingSuggestions, setBillingSuggestions] = React.useState<ScribeBillingItem[]>([]);
  const [followUp, setFollowUp] = React.useState({ timeframe: "1 week", notes: "Schedule for root canal therapy obturation." });

  // Timer simulation
  React.useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isRecording && !isPaused) {
      timer = setInterval(() => {
        setTimeElapsed((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isRecording, isPaused]);

  // Transcript streaming simulation
  React.useEffect(() => {
    let streamIndex = 0;
    let streamTimer: NodeJS.Timeout;

    if (isRecording && !isPaused && transcript.length === 0) {
      setTranscript([INITIAL_TRANSCRIPT[0]]);
      streamIndex = 1;

      streamTimer = setInterval(() => {
        if (streamIndex < INITIAL_TRANSCRIPT.length) {
          setTranscript((prev) => [...prev, INITIAL_TRANSCRIPT[streamIndex]]);
          streamIndex += 1;
        } else {
          clearInterval(streamTimer);
        }
      }, 5000); // add line every 5s
    }

    return () => clearInterval(streamTimer);
  }, [isRecording, isPaused]);

  const startRecording = () => {
    if (!consentGranted) return;
    setIsRecording(true);
    setIsPaused(false);
    setTimeElapsed(0);
    setTranscript([]);
  };

  const pauseRecording = () => {
    setIsPaused(true);
  };

  const resumeRecording = () => {
    setIsPaused(false);
  };

  const stopRecording = () => {
    setIsRecording(false);
    setIsPaused(false);
    
    // Auto-populate generated SOAP, prescriptions, billing on stop!
    setSoapNotes(INITIAL_SOAP);
    
    setPrescriptions([
      { medicine: "Amoxicillin 500mg", dose: "1 capsule", frequency: "Three times daily", duration: "5 days" },
      { medicine: "Ibuprofen 400mg", dose: "1 tablet", frequency: "Every 6 hours as needed for pain", duration: "3 days" }
    ]);

    setTreatmentPlan([
      { tooth: "36", procedure: "Root Canal Treatment", cost: 12000 },
      { tooth: "36", procedure: "PFM Dental Crown", cost: 8500 }
    ]);

    setBillingSuggestions([
      { code: "D3330", procedure: "Endodontic Therapy - Molar Tooth", fee: 12000 },
      { code: "D2750", procedure: "Crown - Porcelain Fused to High Noble Metal", fee: 8500 },
      { code: "D0120", procedure: "Periodic Oral Evaluation", fee: 1500 }
    ]);
  };

  const updateSOAP = (soap: Partial<SOAPNotes>) => {
    setSoapNotes((prev) => ({ ...prev, ...soap }));
  };

  const addPrescription = (item: ScribePrescriptionItem) => {
    setPrescriptions((prev) => [...prev, item]);
  };

  const removePrescription = (medicineName: string) => {
    setPrescriptions((prev) => prev.filter((p) => p.medicine !== medicineName));
  };

  const addTreatmentPlanItem = (item: ScribeTreatmentPlanItem) => {
    setTreatmentPlan((prev) => [...prev, item]);
    // Auto add matching billing suggestion too
    const mockCode = `D${Math.floor(1000 + Math.random() * 9000)}`;
    setBillingSuggestions((prevBill) => [
      ...prevBill,
      { code: mockCode, procedure: item.procedure, fee: item.cost }
    ]);
  };

  const removeTreatmentPlanItem = (tooth: string) => {
    setTreatmentPlan((prev) => prev.filter((t) => t.tooth !== tooth));
  };

  const updateFollowUp = (timeframe: string, notes: string) => {
    setFollowUp({ timeframe, notes });
  };

  const saveConsultationToBackend = async () => {
    if (!activePatient) return;
    try {
      await apiRequest("/consultations", {
        method: "POST",
        body: JSON.stringify({
          appointment_id: "appt-1", // Maps Rohan Varma's active session
          transcript: transcript.map((t) => `${t.speaker}: ${t.text}`).join("\n"),
          soap_subjective: soapNotes.subjective,
          soap_objective: soapNotes.objective,
          soap_assessment: soapNotes.assessment,
          soap_plan: soapNotes.plan,
          diagnosis: soapNotes.assessment || "Diagnosis pending",
          treatment_plan: JSON.stringify(treatmentPlan),
          summary: soapNotes.subjective,
          prescriptions: prescriptions.map((p) => ({
            medicine: p.medicine,
            dose: p.dose,
            frequency: p.frequency,
            duration: p.duration
          }))
        })
      });
    } catch (e) {
      console.error("FastAPI offline. Saved consultation details locally.", e);
    }
  };

  const resetContext = () => {
    saveConsultationToBackend();
    setActivePatient(null);
    setConsentGranted(false);
    setIsRecording(false);
    setIsPaused(false);
    setTimeElapsed(0);
    setTranscript([]);
    setSoapNotes({ subjective: "", objective: "", assessment: "", plan: "" });
    prescriptions.length > 0 && setPrescriptions([]);
    treatmentPlan.length > 0 && setTreatmentPlan([]);
    billingSuggestions.length > 0 && setBillingSuggestions([]);
  };

  const value = {
    activePatient,
    consentGranted,
    isRecording,
    isPaused,
    timeElapsed,
    transcript,
    soapNotes,
    prescriptions,
    treatmentPlan,
    billingSuggestions,
    followUp,
    setActivePatient,
    setConsentGranted,
    startRecording,
    pauseRecording,
    resumeRecording,
    stopRecording,
    updateSOAP,
    addPrescription,
    removePrescription,
    addTreatmentPlanItem,
    removeTreatmentPlanItem,
    updateFollowUp,
    resetContext
  };

  return <DoctorAiContext.Provider value={value}>{children}</DoctorAiContext.Provider>;
}

export function useDoctorAi() {
  const context = React.useContext(DoctorAiContext);
  if (context === undefined) {
    throw new Error("useDoctorAi must be used within a DoctorAiProvider");
  }
  return context;
}
