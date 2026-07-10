"use client";

import * as React from "react";
import type { AppointmentStatus } from "@/types";
import { apiRequest } from "@/lib/api";

export interface EMRDemographics {
  id: string;
  name: string;
  age: string;
  gender: string;
  bloodGroup: string;
  alerts: string[];
  allergies: string[];
  insurance: { provider: string; policyNumber: string; expiry: string };
  emergencyContact: { name: string; relation: string; phone: string };
  photo?: string;
}

export interface EMRVisit {
  id: string;
  date: string;
  doctor: string;
  diagnosis: string;
  soapNotes: { subjective: string; objective: string; assessment: string; plan: string };
  prescriptions: { medicine: string; dose: string; freq: string; dur: string }[];
  treatments: { tooth: string; procedure: string; cost: number }[];
  attachments: { name: string; type: string; url: string }[];
  invoice: { id: string; amount: number; status: "paid" | "pending" };
  transcript?: string;
  audioUrl?: string;
}

export interface EMRPrescriptionItem {
  id: string;
  date: string;
  medicine: string;
  dose: string;
  duration: string;
  doctor: string;
}

export interface EMRTreatmentStep {
  visitNumber: number;
  label: string;
  status: "completed" | "in-progress" | "pending";
  date?: string;
  description: string;
}

export interface EMRTreatmentPlan {
  id: string;
  title: string;
  toothNumber: string;
  status: "active" | "completed" | "proposed";
  steps: EMRTreatmentStep[];
}

export interface EMRDocument {
  id: string;
  name: string;
  type: "x-ray" | "cbct" | "opg" | "photo" | "pdf" | "insurance" | "consent";
  date: string;
  size: string;
  url: string;
}

export interface EMRConsent {
  id: string;
  title: string;
  description: string;
  signed: boolean;
  signedDate?: string;
  signatureText?: string;
}

export interface PatientMedicalRecord {
  demographics: EMRDemographics;
  visits: EMRVisit[];
  prescriptions: EMRPrescriptionItem[];
  treatmentPlans: EMRTreatmentPlan[];
  documents: EMRDocument[];
  consents: EMRConsent[];
}

interface EmrContextType {
  activeRecord: PatientMedicalRecord | null;
  recordsList: EMRDemographics[];
  loadPatientRecord: (id: string) => void;
  updateConsent: (consentId: string, signed: boolean, signatureText?: string) => void;
  addDocument: (doc: Omit<EMRDocument, "id">) => void;
  removeDocument: (docId: string) => void;
}

const EmrContext = React.createContext<EmrContextType | undefined>(undefined);

const STORAGE_KEY_EMR = "dental_ai_os_emr_database";

const MOCK_RECORDS: PatientMedicalRecord[] = [
  {
    demographics: {
      id: "pat-rv12",
      name: "Rohan Varma",
      age: "32",
      gender: "Male",
      bloodGroup: "O Positive",
      alerts: ["Penicillin Allergy", "Latex Sensitivity"],
      allergies: ["Penicillin", "Latex"],
      insurance: { provider: "Star Health Insurance", policyNumber: "SH-99210-A", expiry: "12/2028" },
      emergencyContact: { name: "Anjali Varma", relation: "Wife", phone: "+91 98765 43210" },
      photo: "RV"
    },
    visits: [
      {
        id: "vis-3",
        date: "Yesterday, 02:30 PM",
        doctor: "Dr. Ananya Sharma",
        diagnosis: "Symptomatic Irreversible Pulpitis - Tooth 36",
        soapNotes: {
          subjective: "Patient Rohan Varma complains of severe throbbing pain in lower left jaw quadrant. Pain score rated 9/10.",
          objective: "Intraoral examination reveals deep carious lesion on Tooth #36.",
          assessment: "Symptomatic Irreversible Pulpitis with Acute Apical Periodontitis on Tooth #36.",
          plan: "Schedule Root Canal Treatment (RCT) for Tooth #36."
        },
        prescriptions: [
          { medicine: "Amoxicillin 500mg", dose: "1 capsule", freq: "Three times daily", dur: "5 days" },
          { medicine: "Ibuprofen 400mg", dose: "1 tablet", freq: "Every 6 hours as needed for pain", dur: "3 days" }
        ],
        treatments: [
          { tooth: "36", procedure: "Endodontic Access & Cleaning", cost: 5000 }
        ],
        attachments: [
          { name: "Periapical X-Ray Tooth 36.png", type: "x-ray", url: "/scans/rxt-36.png" }
        ],
        invoice: { id: "inv-202", amount: 5000, status: "paid" },
        transcript: "Doctor: Open wide please. Yes, looking at Tooth 36... there is deep occlusal decay, and it's extremely sensitive to percussion."
      }
    ],
    prescriptions: [
      { id: "pr-1", date: "Yesterday", medicine: "Amoxicillin 500mg", dose: "1 capsule (3x daily)", duration: "5 days", doctor: "Dr. Ananya Sharma" },
      { id: "pr-2", date: "Yesterday", medicine: "Ibuprofen 400mg", dose: "1 tablet (4x daily as needed)", duration: "3 days", doctor: "Dr. Ananya Sharma" }
    ],
    treatmentPlans: [
      {
        id: "plan-1",
        title: "Root Canal & Crown Restoration",
        toothNumber: "36",
        status: "active",
        steps: [
          { visitNumber: 1, label: "Consultation & Pulp Extirpation", status: "completed", date: "Yesterday", description: "Diagnosis, local anesthesia, pulpal chamber access and root canals cleaning." },
          { visitNumber: 2, label: "Root Canal Obturation", status: "in-progress", description: "Sealing of pulp canals with Gutta-Percha points." },
          { visitNumber: 3, label: "Post & Core Buildup", status: "pending", description: "Tooth structure reinforcement." },
          { visitNumber: 4, label: "Crown Cementation", status: "pending", description: "Cementation of porcelain-fused crown." }
        ]
      }
    ],
    documents: [
      { id: "doc-1", name: "OPG Panoramic Full Jaw.png", type: "opg", date: "Yesterday", size: "4.2 MB", url: "/scans/opg-pan.png" },
      { id: "doc-2", name: "Dental Insurance Card.pdf", type: "insurance", date: "15/05/2026", size: "1.2 MB", url: "/insurance/star-health.pdf" }
    ],
    consents: [
      { id: "con-1", title: "Standard Endodontic Consent Form", description: "I authorize Root Canal Treatment (RCT) on Tooth #36.", signed: true, signedDate: "Yesterday", signatureText: "Rohan Varma" },
      { id: "con-2", title: "Voice Recording & Scribe Authorization", description: "I authorize recording of clinical consultations.", signed: false }
    ]
  }
];

export function EmrProvider({ children }: { children: React.ReactNode }) {
  const [records, setRecords] = React.useState<PatientMedicalRecord[]>([]);
  const [activeRecord, setActiveRecord] = React.useState<PatientMedicalRecord | null>(null);

  // Load from localStorage on mount
  React.useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY_EMR);
      if (stored) {
        const parsed = JSON.parse(stored);
        setRecords(parsed);
        setActiveRecord(parsed[0] || null);
      } else {
        setRecords(MOCK_RECORDS);
        setActiveRecord(MOCK_RECORDS[0]);
        localStorage.setItem(STORAGE_KEY_EMR, JSON.stringify(MOCK_RECORDS));
      }
    } catch (e) {
      console.error("Failed loading EMR database:", e);
      setRecords(MOCK_RECORDS);
      setActiveRecord(MOCK_RECORDS[0]);
    }
  }, []);

  const saveDatabase = (updated: PatientMedicalRecord[]) => {
    setRecords(updated);
    try {
      localStorage.setItem(STORAGE_KEY_EMR, JSON.stringify(updated));
    } catch (e) {
      console.error("Failed saving EMR database:", e);
    }
  };

  const loadPatientRecord = async (id: string) => {
    try {
      const backendData = await apiRequest(`/emr/${id}`);
      if (backendData && backendData.demographics) {
        // Map backend schemas
        const loaded: PatientMedicalRecord = {
          demographics: {
            id: backendData.demographics.id,
            name: backendData.demographics.name,
            age: backendData.demographics.age || "32",
            gender: backendData.demographics.gender || "Male",
            bloodGroup: backendData.demographics.bloodGroup || "O Positive",
            alerts: backendData.demographics.alerts || [],
            allergies: backendData.demographics.allergies || [],
            insurance: backendData.demographics.insurance || { provider: "None", policyNumber: "None", expiry: "None" },
            emergencyContact: backendData.demographics.emergencyContact || { name: "None", relation: "None", phone: "None" }
          },
          visits: backendData.visits || [],
          prescriptions: backendData.visits.flatMap((v: any) => 
            v.prescriptions.map((pr: any, index: number) => ({
              id: `pr-${v.id}-${index}`,
              date: v.date,
              medicine: pr.medicine,
              dose: pr.dose,
              duration: pr.dur,
              doctor: v.doctor
            }))
          ),
          treatmentPlans: activeRecord?.treatmentPlans || MOCK_RECORDS[0].treatmentPlans, // roadmap fallback
          documents: backendData.documents || [],
          consents: backendData.consents || []
        };
        
        setActiveRecord(loaded);
        const updatedDb = records.map((r) => r.demographics.id === id ? loaded : r);
        setRecords(updatedDb);
        return;
      }
    } catch (err) {
      console.warn("FastAPI backend is offline. Loading EMR record from localStorage.");
    }
    
    // Fallback to local storage
    const record = records.find((r) => r.demographics.id === id);
    if (record) {
      setActiveRecord(record);
    }
  };

  const updateConsent = async (consentId: string, signed: boolean, signatureText?: string) => {
    if (!activeRecord) return;

    // 1. Post to FastAPI Backend
    if (signed) {
      try {
        await apiRequest(`/emr/consent/${consentId}/sign`, {
          method: "POST",
          body: JSON.stringify({ signature_text: signatureText || "Digitally Verified" })
        });
      } catch (backendErr) {
        console.error("FastAPI offline. Logged signature locally.", backendErr);
      }
    }

    // 2. Update local state
    const updatedConsents = activeRecord.consents.map((c) => {
      if (c.id === consentId) {
        return {
          ...c,
          signed,
          signatureText: signed ? signatureText || "Digitally Verified" : undefined,
          signedDate: signed ? new Date().toLocaleDateString([], { dateStyle: "medium" }) : undefined
        };
      }
      return c;
    });

    const updatedRecord = {
      ...activeRecord,
      consents: updatedConsents
    };

    setActiveRecord(updatedRecord);

    const updatedDb = records.map((r) =>
      r.demographics.id === activeRecord.demographics.id ? updatedRecord : r
    );
    saveDatabase(updatedDb);
  };

  const addDocument = async (doc: Omit<EMRDocument, "id">) => {
    if (!activeRecord) return;
    const docId = `doc-${Math.random().toString(36).substr(2, 9)}`;

    // 1. Post to FastAPI Backend
    try {
      await apiRequest(`/emr/${activeRecord.demographics.id}/documents`, {
        method: "POST",
        body: JSON.stringify({
          name: doc.name,
          type: doc.type,
          date: doc.date,
          size: doc.size,
          url: doc.url
        })
      });
    } catch (backendErr) {
      console.error("FastAPI offline. Registered document locally.", backendErr);
    }

    // 2. Update local state
    const newDoc: EMRDocument = {
      ...doc,
      id: docId
    };

    const updatedRecord = {
      ...activeRecord,
      documents: [newDoc, ...activeRecord.documents]
    };

    setActiveRecord(updatedRecord);

    const updatedDb = records.map((r) =>
      r.demographics.id === activeRecord.demographics.id ? updatedRecord : r
    );
    saveDatabase(updatedDb);
  };

  const removeDocument = async (docId: string) => {
    if (!activeRecord) return;

    // 1. Delete from FastAPI Backend
    try {
      await apiRequest(`/emr/documents/${docId}`, {
        method: "DELETE"
      });
    } catch (backendErr) {
      console.error("FastAPI offline. Removed document locally.", backendErr);
    }

    // 2. Update local state
    const updatedRecord = {
      ...activeRecord,
      documents: activeRecord.documents.filter((d) => d.id !== docId)
    };

    setActiveRecord(updatedRecord);

    const updatedDb = records.map((r) =>
      r.demographics.id === activeRecord.demographics.id ? updatedRecord : r
    );
    saveDatabase(updatedDb);
  };

  const recordsList = records.map((r) => r.demographics);

  return (
    <EmrContext.Provider
      value={{
        activeRecord,
        recordsList,
        loadPatientRecord,
        updateConsent,
        addDocument,
        removeDocument
      }}
    >
      {children}
    </EmrContext.Provider>
  );
}

export function useEmr() {
  const context = React.useContext(EmrContext);
  if (context === undefined) {
    throw new Error("useEmr must be used within an EmrProvider");
  }
  return context;
}
