"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import type { AppointmentStatus } from "@/types";

interface StatusBadgeProps {
  status: AppointmentStatus;
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const statusStyles: Record<
    AppointmentStatus,
    { label: string; bg: string; text: string; border: string; dot: string }
  > = {
    requested: {
      label: "Requested",
      bg: "bg-blue-50/50 dark:bg-blue-950/30",
      text: "text-blue-600 dark:text-blue-400",
      border: "border-blue-200 dark:border-blue-800/40",
      dot: "bg-blue-500",
    },
    confirmed: {
      label: "Confirmed",
      bg: "bg-teal-50/50 dark:bg-teal-950/30",
      text: "text-teal-600 dark:text-teal-400",
      border: "border-teal-200 dark:border-teal-800/40",
      dot: "bg-teal-500",
    },
    "checked-in": {
      label: "Checked-In",
      bg: "bg-indigo-50/50 dark:bg-indigo-950/30",
      text: "text-indigo-600 dark:text-indigo-400",
      border: "border-indigo-200 dark:border-indigo-800/40",
      dot: "bg-indigo-500",
    },
    "consultation-started": {
      label: "In Consultation",
      bg: "bg-violet-50/50 dark:bg-violet-950/30",
      text: "text-violet-600 dark:text-violet-400",
      border: "border-violet-200 dark:border-violet-800/40",
      dot: "bg-violet-500 animate-pulse",
    },
    "treatment-completed": {
      label: "Treatment Completed",
      bg: "bg-emerald-50/50 dark:bg-emerald-950/30",
      text: "text-emerald-600 dark:text-emerald-400",
      border: "border-emerald-200 dark:border-emerald-800/40",
      dot: "bg-emerald-500",
    },
    "billing-pending": {
      label: "Billing Pending",
      bg: "bg-amber-50/50 dark:bg-amber-950/30",
      text: "text-amber-600 dark:text-amber-400",
      border: "border-amber-200 dark:border-amber-800/40",
      dot: "bg-amber-500 animate-bounce",
    },
    completed: {
      label: "Completed",
      bg: "bg-green-50/50 dark:bg-green-950/30",
      text: "text-green-600 dark:text-green-400",
      border: "border-green-200 dark:border-green-800/40",
      dot: "bg-green-500",
    },
    cancelled: {
      label: "Cancelled",
      bg: "bg-red-50/50 dark:bg-red-950/30",
      text: "text-red-600 dark:text-red-400",
      border: "border-red-200 dark:border-red-800/40",
      dot: "bg-red-500",
    },
    rescheduled: {
      label: "Rescheduled",
      bg: "bg-sky-50/50 dark:bg-sky-950/30",
      text: "text-sky-600 dark:text-sky-400",
      border: "border-sky-200 dark:border-sky-800/40",
      dot: "bg-sky-500",
    },
    emergency: {
      label: "Emergency",
      bg: "bg-rose-50/50 dark:bg-rose-950/30",
      text: "text-rose-600 dark:text-rose-400",
      border: "border-rose-200 dark:border-rose-800/40",
      dot: "bg-rose-500 animate-ping",
    },
    waiting: {
      label: "Waiting Room",
      bg: "bg-slate-50/50 dark:bg-slate-950/30",
      text: "text-slate-600 dark:text-slate-400",
      border: "border-slate-200 dark:border-slate-800/40",
      dot: "bg-slate-500",
    },
  };

  const style = statusStyles[status] || statusStyles.requested;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10px] font-bold tracking-wide uppercase shadow-sm shrink-0",
        style.bg,
        style.text,
        style.border,
        className
      )}
    >
      <span className={cn("h-1.5 w-1.5 rounded-full shrink-0", style.dot)} aria-hidden="true" />
      {style.label}
    </span>
  );
}
