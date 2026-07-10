"use client";

import * as React from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, Plus, MapPin, Clock, Stethoscope, User } from "lucide-react";
import { useAppointments } from "@/contexts/AppointmentContext";
import { PageHeader } from "@/components/shared/PageHeader";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/cards/GlassCard";
import { useToast } from "@/components/ui/use-toast";
import { StatusBadge } from "@/components/appointments/StatusBadge";

const DAYS_OF_WEEK = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const HOURS = [
  "09:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "01:00 PM",
  "02:00 PM",
  "03:00 PM",
  "04:00 PM",
  "05:00 PM"
];

export default function AppointmentCalendarPage() {
  const { appointments, rescheduleAppointment } = useAppointments();
  const { toast } = useToast();
  const [view, setView] = React.useState<"day" | "week" | "month">("week");
  const [currentDate, setCurrentDate] = React.useState(new Date());

  const handleRescheduleMock = async (id: string, newTime: string) => {
    try {
      const todayStr = new Date().toISOString().split("T")[0];
      await rescheduleAppointment(id, todayStr, newTime);
      toast({
        title: "Slot Rescheduled",
        description: `Appointment updated to today at ${newTime} successfully.`,
      });
    } catch (e) {}
  };

  const getWeekDays = (start: Date) => {
    const dates = [];
    const day = start.getDay();
    // Get start of week (Sunday)
    const diff = start.getDate() - day + (day === 0 ? -6 : 0);
    const startOfWeek = new Date(start.setDate(diff));

    for (let i = 0; i < 7; i++) {
      const next = new Date(startOfWeek);
      next.setDate(startOfWeek.getDate() + i);
      dates.push(next);
    }
    return dates;
  };

  const weekDays = getWeekDays(new Date(currentDate));

  return (
    <div className="flex flex-col gap-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <PageHeader
          title="Interactive Scheduler"
          subtitle="Configure time slots, drag-and-drop placeholder visual controls."
          breadcrumbs={[
            { label: "Clinic", href: "/dashboard/appointments" },
            { label: "Appointments", href: "/dashboard/appointments" },
            { label: "Calendar" }
          ]}
        />
        <div className="flex items-center gap-2 shrink-0 z-10">
          <div className="flex border border-border rounded-xl bg-card p-1">
            {(["day", "week", "month"] as const).map((v) => (
              <button
                key={v}
                onClick={() => setView(v)}
                className={`text-xs font-bold px-3.5 py-1.5 rounded-lg uppercase transition-all duration-200 ${
                  view === v
                    ? "bg-primary text-white shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {v}
              </button>
            ))}
          </div>
          <Button variant="gradient" size="sm" asChild leftIcon={<Plus className="h-4 w-4" />}>
            <Link href="/dashboard/book-appointment">Book Slot</Link>
          </Button>
        </div>
      </div>

      {/* Date navigators */}
      <div className="flex items-center justify-between border-b border-border pb-4">
        <div className="flex items-center gap-2.5">
          <Button
            variant="outline"
            size="icon-sm"
            onClick={() => {
              const d = new Date(currentDate);
              d.setDate(d.getDate() - (view === "week" ? 7 : 1));
              setCurrentDate(d);
            }}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="icon-sm"
            onClick={() => {
              const d = new Date(currentDate);
              d.setDate(d.getDate() + (view === "week" ? 7 : 1));
              setCurrentDate(d);
            }}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
          <h3 className="text-sm font-bold text-foreground capitalize">
            {currentDate.toLocaleDateString([], { month: "long", year: "numeric", day: view === "day" ? "numeric" : undefined })}
          </h3>
        </div>

        <span className="text-[10px] font-semibold text-muted-foreground bg-muted rounded-full px-2.5 py-1">
          Timezone: GMT+05:30 (IST)
        </span>
      </div>

      {/* Calendar Grid View */}
      <div className="rounded-3xl border border-border bg-card shadow-glass-md overflow-hidden min-h-[500px]">
        {view === "week" && (
          <div className="flex flex-col h-full overflow-x-auto min-w-[700px]">
            {/* Days header row */}
            <div className="grid grid-cols-8 border-b border-border bg-muted/40 font-bold text-xs text-muted-foreground text-center">
              <div className="py-3 border-r border-border font-bold">Time</div>
              {weekDays.map((d, i) => (
                <div key={i} className="py-3 border-r border-border last:border-0 flex flex-col items-center justify-center">
                  <span>{DAYS_OF_WEEK[d.getDay()]}</span>
                  <span className="text-foreground text-sm font-black mt-0.5">{d.getDate()}</span>
                </div>
              ))}
            </div>

            {/* Hours Grid */}
            <div className="flex-1 flex flex-col">
              {HOURS.map((hour) => (
                <div key={hour} className="grid grid-cols-8 border-b border-border/80 last:border-0 text-xs">
                  {/* Hour cell */}
                  <div className="py-4 border-r border-border font-bold text-muted-foreground/60 text-center flex items-center justify-center bg-muted/10 font-mono">
                    {hour}
                  </div>

                  {/* Days cells */}
                  {weekDays.map((day, idx) => {
                    const dayStr = day.toISOString().split("T")[0];
                    const appt = appointments.find((a) => a.date === dayStr && a.time === hour);
                    
                    return (
                      <div
                        key={idx}
                        className="p-1 border-r border-border last:border-0 min-h-[70px] relative group hover:bg-muted/10 transition-colors"
                      >
                        {appt ? (
                          <div className="absolute inset-1 rounded-xl bg-primary/5 border border-primary/20 p-2 shadow-sm flex flex-col justify-between overflow-hidden">
                            <div>
                              <p className="text-[10px] font-extrabold text-foreground truncate">{appt.patientName}</p>
                              <p className="text-[8px] text-muted-foreground leading-none mt-0.5 truncate">{appt.service}</p>
                            </div>
                            <div className="flex items-center justify-between mt-1">
                              <span className="text-[8px] text-primary font-bold">{appt.time}</span>
                              <StatusBadge status={appt.status} className="scale-75 origin-right" />
                            </div>
                          </div>
                        ) : (
                          // Mock quick add action
                          <button
                            onClick={() => {
                              toast({
                                title: "Quick Scheduler",
                                description: `Open book form to schedule a slot on ${dayStr} at ${hour}.`,
                              });
                            }}
                            className="absolute inset-0 w-full h-full opacity-0 group-hover:opacity-100 flex items-center justify-center text-[10px] text-primary font-semibold gap-1 bg-primary/5 transition-opacity"
                          >
                            + Quick Slot
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        )}

        {view !== "week" && (
          <div className="p-10 text-center text-xs text-muted-foreground flex flex-col items-center justify-center min-h-[500px]">
            <CalendarIcon className="h-10 w-10 text-muted-foreground/40 mb-3" />
            <p>Day and Month scheduler visualization is coming soon.</p>
            <Button variant="outline" size="sm" className="mt-4" onClick={() => setView("week")}>
              Switch to Week View
            </Button>
          </div>
        )}
      </div>

      {/* Developer quick action simulator */}
      <div className="rounded-2xl border border-dashed border-border bg-muted/40 p-4">
        <h4 className="text-xs font-bold text-foreground mb-3 flex items-center gap-1.5">
          📅 Drag-and-Drop Reschedule Simulator
        </h4>
        <p className="text-[11px] text-muted-foreground mb-4">
          Select any today&apos;s active appointment and choose a target hour below to simulate dragging and updating a slot in the scheduler:
        </p>

        <div className="flex flex-wrap gap-2.5">
          {appointments
            .filter((a) => a.date === new Date().toISOString().split("T")[0])
            .map((appt) => (
              <div key={appt.id} className="rounded-xl bg-card border border-border p-3 flex flex-col gap-2 shadow-sm text-xs">
                <div>
                  <p className="font-bold text-foreground">{appt.patientName}</p>
                  <p className="text-[10px] text-muted-foreground">Current: {appt.time}</p>
                </div>
                
                <div className="flex flex-wrap gap-1">
                  {["09:00 AM", "12:00 PM", "03:30 PM", "05:00 PM"]
                    .filter((t) => t !== appt.time)
                    .map((time) => (
                      <button
                        key={time}
                        onClick={() => handleRescheduleMock(appt.id, time)}
                        className="text-[9px] font-bold bg-muted hover:bg-primary hover:text-white px-2 py-0.5 rounded transition-all"
                      >
                        Move to {time}
                      </button>
                    ))}
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}
