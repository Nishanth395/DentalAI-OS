"use client";

import * as React from "react";
import Link from "next/link";
import { Clock, User, Stethoscope, FileText, Calendar, ArrowRight, AlertTriangle } from "lucide-react";
import { motion } from "framer-motion";
import { StatusBadge } from "@/components/appointments/StatusBadge";
import { Button } from "@/components/ui/button";
import type { Appointment } from "@/types";

interface AppointmentCardProps {
  appointment: Appointment;
  onStatusChange?: (id: string, status: any) => void;
}

export function AppointmentCard({ appointment, onStatusChange }: AppointmentCardProps) {
  return (
    <motion.div
      whileHover={{ y: -3, scale: 1.01 }}
      transition={{ duration: 0.2 }}
      className="relative rounded-2xl border border-border bg-card p-5 shadow-card hover:shadow-card-hover hover:border-primary/20 transition-all duration-300"
    >
      {/* Top row: time + status badge */}
      <div className="flex items-center justify-between gap-3 mb-3.5">
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground font-semibold">
          <Clock className="h-3.5 w-3.5 text-primary" />
          <span>{appointment.time}</span>
          <span className="text-border/80">•</span>
          <span>{appointment.duration} mins</span>
        </div>
        <StatusBadge status={appointment.status} />
      </div>

      {/* Main info */}
      <div className="space-y-2">
        <h3 className="text-sm font-bold text-foreground flex items-center gap-1.5 leading-tight">
          <User className="h-4 w-4 text-muted-foreground shrink-0" />
          {appointment.patientName}
        </h3>
        
        <div className="flex flex-col gap-1.5 text-xs text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <Stethoscope className="h-3.5 w-3.5 shrink-0" />
            <span>{appointment.service} — {appointment.doctorName}</span>
          </div>
          {appointment.chairId && (
            <div className="flex items-center gap-1.5">
              <span className="bg-primary/5 text-primary text-[9px] font-bold uppercase px-2 py-0.5 rounded border border-primary/10">
                {appointment.chairId}
              </span>
            </div>
          )}
          {appointment.allergies && appointment.allergies.length > 0 && (
            <div className="flex items-center gap-1 text-[10px] text-rose-600 font-semibold bg-rose-500/5 px-2 py-0.5 rounded border border-rose-500/10 w-fit">
              <AlertTriangle className="h-3 w-3 shrink-0" />
              <span>Allergy: {appointment.allergies.join(", ")}</span>
            </div>
          )}
        </div>
      </div>

      {appointment.notes && (
        <p className="text-[11px] text-muted-foreground/80 mt-3 line-clamp-1 italic leading-relaxed">
          &ldquo;{appointment.notes}&rdquo;
        </p>
      )}

      {/* Divider */}
      <div className="border-t border-border/60 my-4" />

      {/* Actions */}
      <div className="flex items-center justify-between gap-3 text-xs">
        <Link
          href={`/dashboard/appointments/details/${appointment.id}`}
          className="text-primary hover:text-primary/80 font-bold transition-all flex items-center gap-1 group"
        >
          View Case Details
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        </Link>

        {onStatusChange && appointment.status === "checked-in" && (
          <Button
            variant="outline"
            size="xs"
            onClick={() => onStatusChange(appointment.id, "consultation-started")}
          >
            Start Consultation
          </Button>
        )}
        {onStatusChange && appointment.status === "confirmed" && (
          <Button
            variant="outline"
            size="xs"
            onClick={() => onStatusChange(appointment.id, "checked-in")}
          >
            Check In
          </Button>
        )}
      </div>
    </motion.div>
  );
}
