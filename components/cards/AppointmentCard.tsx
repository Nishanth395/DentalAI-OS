"use client";

import { motion } from "framer-motion";
import { Clock, User, Stethoscope } from "lucide-react";
import { cn, formatDate, getStatusColor, getInitials } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { FADE_UP, SMOOTH_TRANSITION } from "@/lib/constants";
import type { Appointment } from "@/types";

interface AppointmentCardProps {
  appointment: Appointment;
  onClick?: (id: string) => void;
  animated?: boolean;
  delay?: number;
  className?: string;
}

export function AppointmentCard({
  appointment,
  onClick,
  animated = false,
  delay = 0,
  className,
}: AppointmentCardProps) {
  const statusClass = getStatusColor(appointment.status);

  const content = (
    <div
      className={cn(
        "group rounded-2xl border border-border bg-card p-4 shadow-card",
        "transition-all duration-300 ease-smooth",
        onClick && "cursor-pointer hover:shadow-card-hover hover:-translate-y-0.5 hover:border-primary/20",
        className
      )}
      onClick={() => onClick?.(appointment.id)}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={onClick ? (e) => e.key === "Enter" && onClick(appointment.id) : undefined}
    >
      <div className="flex items-start gap-4">
        {/* Patient avatar */}
        <div
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-primary text-white text-sm font-bold shadow-glow-primary"
          aria-hidden="true"
        >
          {getInitials(appointment.patientName)}
        </div>

        {/* Main content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-1">
            <h4 className="text-sm font-semibold text-foreground truncate">
              {appointment.patientName}
            </h4>
            <Badge
              className={cn("shrink-0 text-[10px] font-medium px-2 py-0.5 rounded-full border", statusClass)}
            >
              {appointment.status.replace("-", " ")}
            </Badge>
          </div>

          {/* Service */}
          <p className="text-sm text-muted-foreground mb-2 truncate">
            {appointment.service}
          </p>

          {/* Meta */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
            <div className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {appointment.time} · {appointment.duration}min
              </span>
            </div>
            <div className="flex items-center gap-1">
              <Stethoscope className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="truncate">{appointment.doctorName}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Date footer */}
      <div className="mt-3 pt-3 border-t border-border flex items-center justify-between text-xs text-muted-foreground">
        <span>{formatDate(appointment.date)}</span>
        {appointment.notes && (
          <span className="truncate max-w-[60%] italic">
            {appointment.notes}
          </span>
        )}
      </div>
    </div>
  );

  if (animated) {
    return (
      <motion.div
        variants={FADE_UP}
        initial="hidden"
        animate="visible"
        transition={{ ...SMOOTH_TRANSITION, delay }}
      >
        {content}
      </motion.div>
    );
  }

  return content;
}
