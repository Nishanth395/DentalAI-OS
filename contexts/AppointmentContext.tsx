"use client";

import * as React from "react";
import type { Appointment, AppointmentStatus } from "@/types";
import { apiRequest } from "@/lib/api";

interface AppointmentContextType {
  appointments: Appointment[];
  addAppointment: (appointment: Omit<Appointment, "id" | "history">) => Promise<Appointment>;
  updateAppointmentStatus: (id: string, status: AppointmentStatus, note?: string) => Promise<Appointment>;
  rescheduleAppointment: (id: string, date: string, time: string, note?: string) => Promise<Appointment>;
  deleteAppointment: (id: string) => Promise<void>;
}

const AppointmentContext = React.createContext<AppointmentContextType | undefined>(undefined);

const STORAGE_KEY = "dental_ai_os_appointments_db";

const INITIAL_APPOINTMENTS: Appointment[] = [
  {
    id: "apt-101",
    patientId: "pat-rv12",
    patientName: "Rohan Varma",
    doctorId: "doc-ananya",
    doctorName: "Dr. Ananya Sharma",
    service: "Toothache checkup",
    date: new Date().toISOString().split("T")[0],
    time: "10:00 AM",
    duration: 30,
    status: "confirmed",
    checkInTime: "09:50 AM",
    notes: "Patient is here for severe throbbing lower molar pain.",
    history: [
      { status: "requested", timestamp: "Yesterday, 02:30 PM", note: "Online booking via patient portal." },
      { status: "confirmed", timestamp: "Yesterday, 04:00 PM", note: "Confirmed via WhatsApp AI." }
    ]
  },
  {
    id: "apt-102",
    patientId: "pat-kr45",
    patientName: "Kavitha Reddy",
    doctorId: "doc-suresh",
    doctorName: "Dr. Suresh Kumar",
    service: "Dental Implant consul",
    date: new Date().toISOString().split("T")[0],
    time: "11:30 AM",
    duration: 60,
    status: "waiting",
    checkInTime: "11:20 AM",
    notes: "Requires local anesthesia check.",
    history: [
      { status: "confirmed", timestamp: "Yesterday" },
      { status: "checked-in", timestamp: "Today, 11:20 AM" },
      { status: "waiting", timestamp: "Today, 11:20 AM" }
    ]
  }
];

export function AppointmentProvider({ children }: { children: React.ReactNode }) {
  const [appointments, setAppointments] = React.useState<Appointment[]>([]);

  // Load from FastAPI or fallback to localStorage
  const loadAppointments = React.useCallback(async () => {
    try {
      const data = await apiRequest("/appointments");
      if (data && data.length > 0) {
        // Map backend schema to frontend type structure
        const mapped = data.map((a: any) => ({
          id: a.id,
          patientId: a.patientId,
          patientName: a.patientName,
          doctorId: a.doctorId,
          doctorName: a.doctorName,
          service: a.service,
          date: a.date,
          time: a.time,
          duration: a.duration || 30,
          status: a.status as AppointmentStatus,
          notes: a.notes || "",
          history: a.history || []
        }));
        setAppointments(mapped);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(mapped));
      } else {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
          setAppointments(JSON.parse(stored));
        } else {
          setAppointments(INITIAL_APPOINTMENTS);
          localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_APPOINTMENTS));
        }
      }
    } catch (e) {
      console.warn("FastAPI backend is offline. Loading appointments from localStorage.");
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setAppointments(JSON.parse(stored));
      } else {
        setAppointments(INITIAL_APPOINTMENTS);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_APPOINTMENTS));
      }
    }
  }, []);

  React.useEffect(() => {
    loadAppointments();
  }, [loadAppointments]);

  const saveAppointmentsState = (updatedList: Appointment[]) => {
    setAppointments(updatedList);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedList));
    } catch (e) {
      console.error("Failed saving local state:", e);
    }
  };

  const addAppointment = async (appt: Omit<Appointment, "id" | "history">): Promise<Appointment> => {
    const id = `apt-${Math.floor(100 + Math.random() * 900)}`;
    const newAppt: Appointment = {
      ...appt,
      id,
      history: [{ status: "requested", timestamp: "Just now", note: "Booking registered." }]
    };

    // 1. Post to FastAPI Backend
    try {
      await apiRequest("/appointments", {
        method: "POST",
        body: JSON.stringify({
          id,
          patient_id: appt.patientId || "pat-guest",
          doctor_id: appt.doctorId || "doc-ananya",
          date: appt.date,
          time: appt.time,
          status: appt.status || "requested",
          reason: appt.service,
          notes: appt.notes || "",
          duration: appt.duration || 30
        })
      });
    } catch (backendErr) {
      console.error("FastAPI offline. Registered appointment locally.", backendErr);
    }

    // 2. Update local state
    const updated = [newAppt, ...appointments];
    saveAppointmentsState(updated);
    return newAppt;
  };

  const updateAppointmentStatus = async (id: string, status: AppointmentStatus, note?: string): Promise<Appointment> => {
    // 1. Put to FastAPI Backend
    try {
      await apiRequest(`/appointments/${id}/status`, {
        method: "PUT",
        body: JSON.stringify({ status })
      });
    } catch (backendErr) {
      console.error("FastAPI offline. Updated status locally.", backendErr);
    }

    // 2. Update local state
    const updated = appointments.map((a) => {
      if (a.id === id) {
        const history = [
          ...(a.history || []),
          { status, timestamp: "Just now", note: note || `Status updated to ${status}.` }
        ];
        return { ...a, status, history };
      }
      return a;
    });

    const target = updated.find((a) => a.id === id);
    saveAppointmentsState(updated);
    return target!;
  };

  const rescheduleAppointment = async (id: string, date: string, time: string, note?: string): Promise<Appointment> => {
    // 1. Put to FastAPI Backend
    try {
      await apiRequest(`/appointments/${id}/reschedule?date=${encodeURIComponent(date)}&time=${encodeURIComponent(time)}`, {
        method: "PUT"
      });
    } catch (backendErr) {
      console.error("FastAPI offline. Rescheduled appointment locally.", backendErr);
    }

    // 2. Update local state
    const updated = appointments.map((a) => {
      if (a.id === id) {
        const history = [
          ...(a.history || []),
          { status: "rescheduled" as AppointmentStatus, timestamp: "Just now", note: note || `Moved to ${date} at ${time}.` }
        ];
        return { ...a, date, time, status: "rescheduled" as AppointmentStatus, history };
      }
      return a;
    });

    const target = updated.find((a) => a.id === id);
    saveAppointmentsState(updated);
    return target!;
  };

  const deleteAppointment = async (id: string): Promise<void> => {
    // 1. Delete from FastAPI Backend
    try {
      await apiRequest(`/appointments/${id}`, {
        method: "DELETE"
      });
    } catch (backendErr) {
      console.error("FastAPI offline. Removed appointment locally.", backendErr);
    }

    // 2. Update local state
    const updated = appointments.filter((a) => a.id !== id);
    saveAppointmentsState(updated);
  };

  return (
    <AppointmentContext.Provider
      value={{
        appointments,
        addAppointment,
        updateAppointmentStatus,
        rescheduleAppointment,
        deleteAppointment
      }}
    >
      {children}
    </AppointmentContext.Provider>
  );
}

export function useAppointments() {
  const context = React.useContext(AppointmentContext);
  if (context === undefined) {
    throw new Error("useAppointments must be used within an AppointmentProvider");
  }
  return context;
}
