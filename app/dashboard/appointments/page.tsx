"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Calendar as CalendarIcon, List, DoorOpen, Users, Clock, Plus, BarChart3, TrendingUp, AlertTriangle } from "lucide-react";
import { useAppointments } from "@/contexts/AppointmentContext";
import { PageHeader } from "@/components/shared/PageHeader";
import { StatisticCard } from "@/components/cards/StatisticCard";
import { AppointmentCard } from "@/components/appointments/AppointmentCard";
import { Button } from "@/components/ui/button";
import { STAGGER_CHILDREN, FADE_UP, SMOOTH_TRANSITION } from "@/lib/constants";

export default function AppointmentsHubPage() {
  const { appointments, updateAppointmentStatus } = useAppointments();

  const handleStatusChange = async (id: string, newStatus: any) => {
    await updateAppointmentStatus(id, newStatus);
  };

  // Dynamic calculations
  const todayStr = new Date().toISOString().split("T")[0];
  const todayAppts = appointments.filter((a) => a.date === todayStr);
  const scheduledCount = todayAppts.length;
  
  const waitingCount = todayAppts.filter(
    (a) => a.status === "checked-in" || a.status === "waiting"
  ).length;

  const activeCount = todayAppts.filter(
    (a) => a.status === "consultation-started" || a.status === "treatment-completed"
  ).length;

  const completedCount = todayAppts.filter((a) => a.status === "completed").length;

  const stats = [
    { label: "Today's Appointments", value: scheduledCount, trend: 15, trendDirection: "up" as const, description: "scheduled slots" },
    { label: "Waiting Room Load", value: waitingCount, trend: 5, trendDirection: "down" as const, description: "patients waiting" },
    { label: "Active Operations", value: activeCount, trend: 8, trendDirection: "up" as const, description: "chairs occupied" },
    { label: "Completed Checkouts", value: completedCount, trend: 20, trendDirection: "up" as const, description: "today's count" },
  ];

  return (
    <motion.div
      variants={STAGGER_CHILDREN}
      initial="hidden"
      animate="visible"
      className="flex flex-col gap-8"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <PageHeader
          title="Appointments Console"
          subtitle="Real-time scheduling logs, operatory chairs tracking, and reception queues."
          breadcrumbs={[{ label: "Clinic", href: "/dashboard/appointments" }, { label: "Appointments" }]}
        />
        <div className="flex flex-wrap gap-2.5 shrink-0 z-10">
          <Button variant="outline" size="sm" asChild leftIcon={<CalendarIcon className="h-4 w-4" />}>
            <Link href="/dashboard/appointments/calendar">Calendar Grid</Link>
          </Button>
          <Button variant="outline" size="sm" asChild leftIcon={<List className="h-4 w-4" />}>
            <Link href="/dashboard/appointments/list">Search List</Link>
          </Button>
          <Button variant="outline" size="sm" asChild leftIcon={<DoorOpen className="h-4 w-4" />}>
            <Link href="/dashboard/appointments/waiting-room">Waiting Room</Link>
          </Button>
          <Button variant="gradient" size="sm" asChild leftIcon={<Plus className="h-4 w-4" />}>
            <Link href="/dashboard/book-appointment">Book New Slot</Link>
          </Button>
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <StatisticCard
            key={stat.label}
            stat={stat}
            animated
            delay={i * 0.05}
            icon={
              i === 0 ? (
                <CalendarIcon className="h-4.5 w-4.5 text-blue-500" />
              ) : i === 1 ? (
                <Users className="h-4.5 w-4.5 text-indigo-500" />
              ) : i === 2 ? (
                <DoorOpen className="h-4.5 w-4.5 text-teal-500" />
              ) : (
                <Clock className="h-4.5 w-4.5 text-green-500" />
              )
            }
          />
        ))}
      </div>

      {/* Main console layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Today's Queue Column */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          <h3 className="text-base font-bold text-foreground flex items-center gap-2">
            <Clock className="h-4.5 w-4.5 text-primary" /> Today&apos;s Active Flow
          </h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {todayAppts.length === 0 ? (
              <div className="col-span-2 rounded-2xl border border-dashed border-border p-12 text-center text-xs text-muted-foreground">
                No appointments scheduled for today. Click &quot;Book New Slot&quot; to schedule one.
              </div>
            ) : (
              todayAppts.map((appt) => (
                <AppointmentCard
                  key={appt.id}
                  appointment={appt}
                  onStatusChange={handleStatusChange}
                />
              ))
            )}
          </div>
        </div>

        {/* Sidebar Alerts / Telemetry */}
        <div className="flex flex-col gap-6">
          <h3 className="text-base font-bold text-foreground">Clinic Telemetry</h3>

          {/* Quick Stats list */}
          <div className="rounded-2xl border border-border bg-card p-5 shadow-sm space-y-4">
            <p className="text-[10px] font-bold text-muted-foreground/60 uppercase tracking-widest">Live Room Status</p>
            <div className="flex flex-col gap-3 text-xs">
              {[
                { label: "Dental Chair 1", status: "Occupied - Dr. Ananya", color: "text-blue-500" },
                { label: "Dental Chair 2", status: "Occupied - Dr. Suresh", color: "text-teal-500" },
                { label: "Dental Chair 3", status: "Available", color: "text-green-500" },
              ].map((c) => (
                <div key={c.label} className="flex justify-between items-center py-2 border-b border-border/60 last:border-0">
                  <span className="font-semibold text-foreground">{c.label}</span>
                  <span className={`font-medium ${c.color}`}>{c.status}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Emergency Alert block */}
          {appointments.some(a => a.status === "emergency" && a.date === todayStr) && (
            <div className="rounded-2xl border border-rose-500/20 bg-rose-500/5 p-5 flex items-start gap-4 animate-pulse">
              <div className="h-10 w-10 shrink-0 rounded-xl bg-rose-500/10 text-rose-500 flex items-center justify-center">
                <AlertTriangle className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-rose-600">Active Emergency Triage</h4>
                <p className="text-[11px] text-muted-foreground/80 mt-1 leading-relaxed">
                  A high-priority pediatric patient with active dental trauma is checked-in.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
