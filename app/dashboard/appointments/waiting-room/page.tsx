"use client";

import * as React from "react";
import { DoorOpen, Play, CheckCircle2, UserCheck, AlertTriangle } from "lucide-react";
import { useAppointments } from "@/contexts/AppointmentContext";
import { PageHeader } from "@/components/shared/PageHeader";
import { QueueBoard } from "@/components/appointments/QueueBoard";

export default function WaitingRoomPage() {
  const { appointments, updateAppointmentStatus } = useAppointments();

  const handleStatusChange = async (id: string, newStatus: any) => {
    await updateAppointmentStatus(id, newStatus);
  };

  // Get statistics
  const todayStr = new Date().toISOString().split("T")[0];
  const todayAppts = appointments.filter((a) => a.date === todayStr);
  const checkedIn = todayAppts.filter((a) => a.status === "checked-in" || a.status === "waiting").length;
  const inConsultation = todayAppts.filter((a) => a.status === "consultation-started").length;
  const completedToday = todayAppts.filter((a) => a.status === "completed").length;

  return (
    <div className="flex flex-col gap-8">
      {/* Header */}
      <PageHeader
        title="Live Waiting Room Monitor"
        subtitle="Manage checked-in queue and track active treatment operatory chairs."
        breadcrumbs={[
          { label: "Clinic", href: "/dashboard/appointments" },
          { label: "Appointments", href: "/dashboard/appointments" },
          { label: "Waiting Room" }
        ]}
      />

      {/* Overview Analytics mini-cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: "Patients in Waiting Room", value: checkedIn, icon: UserCheck, color: "text-blue-500 bg-blue-500/10" },
          { label: "Active in Surgery Chairs", value: inConsultation, icon: DoorOpen, color: "text-teal-500 bg-teal-500/10" },
          { label: "Completed Checkouts Today", value: completedToday, icon: CheckCircle2, color: "text-green-500 bg-green-500/10" },
        ].map((item, idx) => {
          const Icon = item.icon;
          return (
            <div key={idx} className="rounded-2xl border border-border bg-card p-5 shadow-sm flex items-center justify-between gap-4">
              <div>
                <p className="text-[10px] font-bold text-muted-foreground/60 uppercase tracking-widest leading-none mb-1.5">{item.label}</p>
                <p className="text-2xl font-black text-foreground">{item.value}</p>
              </div>
              <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${item.color}`}>
                <Icon className="h-5 w-5" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Main Queue Split-Board */}
      <div className="rounded-3xl border border-border bg-card p-6 shadow-glass-md">
        <QueueBoard
          appointments={appointments}
          onStatusChange={handleStatusChange}
        />
      </div>
    </div>
  );
}
