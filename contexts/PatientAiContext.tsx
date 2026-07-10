"use client";

import * as React from "react";
import { supabase } from "@/lib/supabase";

export interface PatientIntakeData {
  name: string;
  age: string;
  gender: string;
  chiefComplaint: string;
  painLevel: number;
  painLocation: string;
  symptoms: string[];
  medicalHistory: string[];
  allergies: string[];
  previousDentalTreatment: string;
  currentMedicines: string;
  emergencyContact: string;
}

export interface UploadedFile {
  name: string;
  type: "x-ray" | "photo" | "pdf" | "insurance" | "prescription";
  size: string;
  url?: string;
}

export interface IntakeSession {
  id: string;
  date: string;
  patientData: PatientIntakeData;
  uploads: UploadedFile[];
  aiSummary: {
    clinicalOverview: string;
    priority: "Low" | "Medium" | "High" | "Emergency";
    isEmergency: boolean;
    recommendations: string[];
  } | null;
}

interface PatientAiContextType {
  currentSession: IntakeSession | null;
  historySessions: IntakeSession[];
  startNewSession: () => void;
  updatePatientData: (data: Partial<PatientIntakeData>) => void;
  addUploadFile: (file: UploadedFile, rawFile?: File) => Promise<void>;
  removeUploadFile: (fileName: string) => void;
  finalizeSession: (summaryText?: string) => Promise<IntakeSession>;
  clearSession: () => void;
}

const PatientAiContext = React.createContext<PatientAiContextType | undefined>(undefined);

const SESSION_KEY = "dental_ai_os_intake_current";
const HISTORY_KEY = "dental_ai_os_intake_history";

const EMPTY_INTAKE: PatientIntakeData = {
  name: "",
  age: "",
  gender: "",
  chiefComplaint: "",
  painLevel: 0,
  painLocation: "",
  symptoms: [],
  medicalHistory: [],
  allergies: [],
  previousDentalTreatment: "",
  currentMedicines: "",
  emergencyContact: "",
};

export function PatientAiProvider({ children }: { children: React.ReactNode }) {
  const [currentSession, setCurrentSession] = React.useState<IntakeSession | null>(null);
  const [historySessions, setHistorySessions] = React.useState<IntakeSession[]>([]);

  // Load from localStorage on mount
  React.useEffect(() => {
    try {
      const currentStored = localStorage.getItem(SESSION_KEY);
      if (currentStored) {
        setCurrentSession(JSON.parse(currentStored));
      }
      
      const historyStored = localStorage.getItem(HISTORY_KEY);
      if (historyStored) {
        setHistorySessions(JSON.parse(historyStored));
      }
    } catch (e) {
      console.error("Failed loading intake session data:", e);
    }
  }, []);

  const saveCurrentSession = (session: IntakeSession | null) => {
    setCurrentSession(session);
    try {
      if (session) {
        localStorage.setItem(SESSION_KEY, JSON.stringify(session));
      } else {
        localStorage.removeItem(SESSION_KEY);
      }
    } catch (e) {
      console.error("Failed saving current session:", e);
    }
  };

  const saveHistory = (history: IntakeSession[]) => {
    setHistorySessions(history);
    try {
      localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
    } catch (e) {
      console.error("Failed saving history sessions:", e);
    }
  };

  const startNewSession = () => {
    const newSession: IntakeSession = {
      id: `intake-${Math.random().toString(36).substr(2, 9)}`,
      date: new Date().toLocaleDateString([], { dateStyle: "medium" }),
      patientData: { ...EMPTY_INTAKE },
      uploads: [],
      aiSummary: null,
    };
    saveCurrentSession(newSession);
  };

  const updatePatientData = (data: Partial<PatientIntakeData>) => {
    if (!currentSession) return;
    const updated = {
      ...currentSession,
      patientData: {
        ...currentSession.patientData,
        ...data,
      },
    };
    saveCurrentSession(updated);
  };

  const addUploadFile = async (file: UploadedFile, rawFile?: File) => {
    if (!currentSession) return;

    let fileUrl = file.url || "";
    
    // 1. Try uploading to Supabase Storage if a raw file is provided
    if (rawFile) {
      try {
        const filePath = `${currentSession.id}/${Date.now()}_${rawFile.name}`;
        const { data, error } = await supabase.storage
          .from("patient-uploads")
          .upload(filePath, rawFile);
          
        if (error) throw error;
        
        // Get public URL
        const { data: { publicUrl } } = supabase.storage
          .from("patient-uploads")
          .getPublicUrl(filePath);
          
        fileUrl = publicUrl;
      } catch (err: any) {
        console.warn("Supabase Storage upload failed or unconfigured, using fallback path.", err.message);
        fileUrl = `/uploads/${rawFile.name}`;
      }
    }

    const fileWithUrl = {
      ...file,
      url: fileUrl || `/uploads/${file.name}`
    };

    const updated = {
      ...currentSession,
      uploads: [...currentSession.uploads, fileWithUrl],
    };
    saveCurrentSession(updated);
  };

  const removeUploadFile = (fileName: string) => {
    if (!currentSession) return;
    const updated = {
      ...currentSession,
      uploads: currentSession.uploads.filter((f) => f.name !== fileName),
    };
    saveCurrentSession(updated);
  };

  const finalizeSession = async (summaryText?: string): Promise<IntakeSession> => {
    if (!currentSession) throw new Error("No active intake session");

    // Simulate AI summary generation
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const data = currentSession.patientData;
    const pain = data.painLevel;
    
    // Determine priority
    let priority: "Low" | "Medium" | "High" | "Emergency" = "Low";
    if (pain >= 9 || data.chiefComplaint.toLowerCase().includes("accident") || data.chiefComplaint.toLowerCase().includes("fracture") || data.chiefComplaint.toLowerCase().includes("severe bleeding")) {
      priority = "Emergency";
    } else if (pain >= 6 || data.symptoms.includes("swelling") || data.symptoms.includes("throbbing-pain")) {
      priority = "High";
    } else if (pain >= 3) {
      priority = "Medium";
    }

    const isEmergency = priority === "Emergency";

    // Build recommendations based on selections
    const recommendations = [];
    if (isEmergency) {
      recommendations.push("Immediate clinical intervention required. Alert on-duty dental surgeon.");
      recommendations.push("Prepare cold compress; avoid hot food/liquids.");
    } else {
      if (data.symptoms.includes("bleeding-gums")) {
        recommendations.push("Use warm saline rinses 2-3 times daily.");
        recommendations.push("Use an extra-soft bristle toothbrush and avoid aggressive brushing.");
      }
      if (data.symptoms.includes("cold-sensitivity")) {
        recommendations.push("Avoid extreme temperature foodstuffs.");
        recommendations.push("Apply desensitizing toothpaste directly to the affected region.");
      }
      recommendations.push("Confirm scheduled appointment details and await triage confirmation.");
    }

    const defaultOverview = `Patient ${data.name} (${data.age} y/o, ${data.gender}) presents with a chief complaint of "${data.chiefComplaint}". Reports a pain score of ${pain}/10 localized in the ${data.painLocation || "general dentition"} region. Key clinical signs include: ${data.symptoms.join(", ") || "none reported"}. Medical history shows: ${data.medicalHistory.join(", ") || "no significant history"}. Allergies reported: ${data.allergies.join(", ") || "none known"}.`;

    const finalized: IntakeSession = {
      ...currentSession,
      aiSummary: {
        clinicalOverview: summaryText || defaultOverview,
        priority,
        isEmergency,
        recommendations,
      },
    };

    // Save to history and clean current session
    saveHistory([finalized, ...historySessions]);
    saveCurrentSession(finalized); // Store current as finalized for display on summary page
    return finalized;
  };

  const clearSession = () => {
    saveCurrentSession(null);
  };

  const value = {
    currentSession,
    historySessions,
    startNewSession,
    updatePatientData,
    addUploadFile,
    removeUploadFile,
    finalizeSession,
    clearSession,
  };

  return <PatientAiContext.Provider value={value}>{children}</PatientAiContext.Provider>;
}

export function usePatientAi() {
  const context = React.useContext(PatientAiContext);
  if (context === undefined) {
    throw new Error("usePatientAi must be used within a PatientAiProvider");
  }
  return context;
}
