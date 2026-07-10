"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, Clock, Calendar, CheckCircle } from "lucide-react";
import { useAppointments } from "@/contexts/AppointmentContext";
import { PageHeader } from "@/components/shared/PageHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { GlassCard } from "@/components/cards/GlassCard";
import { useToast } from "@/components/ui/use-toast";

const TIME_SLOTS = [
  "09:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "01:00 PM",
  "02:00 PM",
  "03:30 PM",
  "04:30 PM",
  "05:00 PM"
];

function ReschedulePage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { toast } = useToast();
  const { appointments, rescheduleAppointment } = useAppointments();

  const id = searchParams.get("id");
  const appointment = appointments.find((a) => a.id === id);

  const [date, setDate] = React.useState("");
  const [time, setTime] = React.useState("");
  const [loading, setLoading] = React.useState(false);

  React.useEffect(() => {
    if (appointment) {
      setDate(appointment.date);
      setTime(appointment.time);
    }
  }, [appointment]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!appointment) return;

    if (!date || !time) {
      toast({
        variant: "error",
        title: "Missing Fields",
        description: "Please select a valid date and time slot.",
      });
      return;
    }

    setLoading(true);
    try {
      await rescheduleAppointment(appointment.id, date, time);
      toast({
        title: "Appointment Rescheduled",
        description: `Successfully moved to ${date} at ${time}.`,
      });
      router.push(`/dashboard/appointments/details/${appointment.id}`);
    } catch (err: any) {
      toast({
        variant: "error",
        title: "Reschedule Failed",
        description: err.message || "Failed to update slot time.",
      });
    } finally {
      setLoading(false);
    }
  };

  if (!appointment) {
    return (
      <div className="flex h-[60vh] items-center justify-center p-6 text-center">
        <div>
          <h2 className="text-lg font-bold text-foreground">No Appointment Selected</h2>
          <p className="text-xs text-muted-foreground mt-1">Please select an appointment from the catalog to reschedule.</p>
          <Button variant="outline" size="sm" className="mt-4" asChild>
            <Link href="/dashboard/appointments/list">Go to Catalog</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-8">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Button variant="outline" size="icon-sm" onClick={() => router.back()} aria-label="Go back">
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <PageHeader
          title="Reschedule Appointment"
          subtitle={`Select new slot details for ${appointment.patientName}`}
          breadcrumbs={[
            { label: "Clinic", href: "/dashboard/appointments" },
            { label: "Appointments", href: "/dashboard/appointments" },
            { label: "Reschedule" }
          ]}
        />
      </div>

      <div className="max-w-md mx-auto w-full">
        <GlassCard padding="lg" animated className="border border-border/80">
          <h3 className="text-sm font-bold text-foreground mb-4">Select New Slot</h3>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              type="date"
              label="New Appointment Date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-foreground">Select New Time Slot</label>
              <div className="grid grid-cols-3 gap-2">
                {TIME_SLOTS.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTime(t)}
                    className={`text-xs py-2 rounded-xl border text-center font-bold transition-all duration-200 ${
                      time === t
                        ? "bg-primary border-primary text-white shadow-sm"
                        : "border-border bg-card text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-border/60 my-4" />

            <div className="flex gap-3">
              <Button variant="outline" className="flex-1" type="button" onClick={() => router.back()}>
                Cancel
              </Button>
              <Button variant="gradient" className="flex-1" type="submit" loading={loading} rightIcon={<CheckCircle className="h-4 w-4" />}>
                Confirm Change
              </Button>
            </div>
          </form>
        </GlassCard>
      </div>
    </div>
  );
}

// Wrap ReschedulePage in Suspense boundary because it uses useSearchParams
export default function ReschedulePageWrapped() {
  return (
    <React.Suspense fallback={<div className="h-40 flex items-center justify-center"><div className="h-6 w-6 animate-spin rounded-full border-2 border-primary border-t-transparent"/></div>}>
      <ReschedulePage />
    </React.Suspense>
  );
}
