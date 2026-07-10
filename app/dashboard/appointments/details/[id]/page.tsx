"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter, useParams } from "next/navigation";
import { ArrowLeft, Clock, User, Stethoscope, FileText, ChevronDown, CheckCircle, Calendar, AlertTriangle } from "lucide-react";
import { useAppointments } from "@/contexts/AppointmentContext";
import { PageHeader } from "@/components/shared/PageHeader";
import { StatusBadge } from "@/components/appointments/StatusBadge";
import { AppointmentTimeline } from "@/components/appointments/AppointmentTimeline";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/cards/GlassCard";
import { useToast } from "@/components/ui/use-toast";
import type { AppointmentStatus } from "@/types";

export default function AppointmentDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const { toast } = useToast();
  const { appointments, updateAppointmentStatus, deleteAppointment } = useAppointments();

  const id = params.id as string;
  const appointment = appointments.find((a) => a.id === id);

  const handleStatusChange = async (newStatus: AppointmentStatus) => {
    if (!appointment) return;
    try {
      await updateAppointmentStatus(appointment.id, newStatus);
      toast({
        title: "Status Updated",
        description: `Appointment status transitioned to ${newStatus.replace("-", " ")} successfully.`,
      });
    } catch (e) {}
  };

  const handleDelete = async () => {
    if (!appointment) return;
    if (confirm("Are you sure you want to cancel this appointment slot?")) {
      try {
        await deleteAppointment(appointment.id);
        toast({
          title: "Slot Removed",
          description: "Appointment has been cancelled and deleted.",
        });
        router.push("/dashboard/appointments");
      } catch (e) {}
    }
  };

  if (!appointment) {
    return (
      <div className="flex h-[60vh] items-center justify-center p-6 text-center">
        <div>
          <h2 className="text-lg font-bold text-foreground">Appointment Not Found</h2>
          <p className="text-xs text-muted-foreground mt-1">Check database file paths or return to appointments list.</p>
          <Button variant="outline" size="sm" className="mt-4" asChild>
            <Link href="/dashboard/appointments">Back to hub</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-3">
          <Button variant="outline" size="icon-sm" onClick={() => router.back()} aria-label="Go back">
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <PageHeader
            title="Appointment Details"
            subtitle={`Manage logs for case ${appointment.id}`}
            breadcrumbs={[
              { label: "Clinic", href: "/dashboard/appointments" },
              { label: "Appointments", href: "/dashboard/appointments" },
              { label: "Details" }
            ]}
          />
        </div>

        <div className="flex items-center gap-2 shrink-0 z-10">
          {/* Status selector */}
          <div className="relative">
            <select
              value={appointment.status}
              onChange={(e) => handleStatusChange(e.target.value as AppointmentStatus)}
              className="flex h-10 rounded-xl border border-input bg-background px-3 py-1 text-sm font-semibold shadow-sm focus:outline-none focus:ring-1 focus:ring-primary cursor-pointer text-foreground"
            >
              <option value="requested">Requested</option>
              <option value="confirmed">Confirmed</option>
              <option value="checked-in">Checked-In</option>
              <option value="waiting">Waiting Room</option>
              <option value="consultation-started">In Consultation</option>
              <option value="treatment-completed">Treatment Completed</option>
              <option value="billing-pending">Billing Pending</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
              <option value="rescheduled">Rescheduled</option>
              <option value="emergency">Emergency</option>
            </select>
          </div>

          <Button variant="outline" size="sm" asChild>
            <Link href={`/dashboard/appointments/reschedule?id=${appointment.id}`}>
              Reschedule
            </Link>
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={handleDelete}
            className="text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950/20 border-red-200 dark:border-red-900/40"
          >
            Remove Slot
          </Button>
        </div>
      </div>

      {/* Main details grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left: Metadata details */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <GlassCard padding="lg" animated className="border border-border/80">
            <h3 className="text-base font-bold text-foreground mb-4">Patient Information</h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
              <div className="flex gap-3 items-start">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <User className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Patient Name</h4>
                  <p className="font-bold text-foreground mt-0.5">{appointment.patientName}</p>
                  <p className="text-[11px] text-muted-foreground leading-none mt-1">ID: {appointment.patientId}</p>
                </div>
              </div>

              <div className="flex gap-3 items-start">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-teal-500/10 text-teal-600 dark:text-teal-400">
                  <Stethoscope className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Treatment & Doctor</h4>
                  <p className="font-bold text-foreground mt-0.5">{appointment.service}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{appointment.doctorName}</p>
                </div>
              </div>

              <div className="flex gap-3 items-start">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-violet-500/10 text-violet-600 dark:text-violet-400">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Schedule Time</h4>
                  <p className="font-bold text-foreground mt-0.5">{appointment.time}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">Date: {appointment.date}</p>
                  <p className="text-[11px] text-muted-foreground leading-none mt-1">Duration: {appointment.duration} mins</p>
                </div>
              </div>

              <div className="flex gap-3 items-start">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-muted text-muted-foreground">
                  <Calendar className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Assigned Chair</h4>
                  <p className="font-bold text-foreground mt-0.5">{appointment.chairId || "None assigned"}</p>
                </div>
              </div>
            </div>

            {appointment.allergies && appointment.allergies.length > 0 && (
              <div className="mt-6 flex items-start gap-3 rounded-xl border border-rose-500/20 bg-rose-500/5 p-4 text-xs">
                <AlertTriangle className="h-5 w-5 text-rose-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-rose-600">Allergy Alert</h4>
                  <p className="text-muted-foreground mt-0.5 leading-relaxed">
                    Patient has reported allergy to: <strong>{appointment.allergies.join(", ")}</strong>. Avoid contact during treatment procedures.
                  </p>
                </div>
              </div>
            )}
          </GlassCard>

          {/* Clinical Notes card */}
          <GlassCard padding="lg" animated delay={0.06} className="border border-border/80 text-left">
            <h3 className="text-base font-bold text-foreground mb-3 flex items-center gap-2">
              <FileText className="h-4.5 w-4.5 text-primary" /> Clinical Intake Notes
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed bg-muted/30 border border-border/60 rounded-xl p-4 min-h-[100px] italic">
              {appointment.notes ? `"${appointment.notes}"` : "No specific diagnostic or pre-op clinical notes added."}
            </p>
          </GlassCard>
        </div>

        {/* Right: History audit trail */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <div className="rounded-3xl border border-border bg-card p-6 shadow-sm">
            <h3 className="text-base font-bold text-foreground mb-6">Status Transition Trail</h3>
            <AppointmentTimeline history={appointment.history} />
          </div>
        </div>
      </div>
    </div>
  );
}
