"use client";

import * as React from "react";
import { Users, DoorOpen, Play, CheckCircle, ArrowRight, UserCheck, Stethoscope } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { StatusBadge } from "@/components/appointments/StatusBadge";
import { Button } from "@/components/ui/button";
import type { Appointment } from "@/types";

interface QueueBoardProps {
  appointments: Appointment[];
  onStatusChange: (id: string, newStatus: any) => void;
}

export function QueueBoard({ appointments, onStatusChange }: QueueBoardProps) {
  // Filters
  const waitingList = appointments.filter(
    (appt) => appt.status === "checked-in" || appt.status === "waiting"
  );

  const activeRooms = appointments.filter(
    (appt) =>
      appt.status === "consultation-started" ||
      appt.status === "treatment-completed" ||
      appt.status === "billing-pending"
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* LEFT: Waiting Room Queue */}
      <div className="lg:col-span-5 flex flex-col gap-4">
        <div className="flex items-center justify-between border-b border-border pb-3">
          <div className="flex items-center gap-2">
            <Users className="h-5 w-5 text-primary" />
            <h2 className="text-base font-semibold text-foreground">Waiting Room Queue</h2>
          </div>
          <span className="text-[10px] font-black bg-primary/10 text-primary px-2.5 py-0.5 rounded-full">
            {waitingList.length} Active
          </span>
        </div>

        <div className="flex flex-col gap-3 min-h-[300px]">
          <AnimatePresence mode="popLayout">
            {waitingList.length === 0 ? (
              <motion.div
                key="empty-waiting"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="rounded-2xl border border-dashed border-border p-8 text-center text-xs text-muted-foreground flex flex-col items-center justify-center min-h-[300px]"
              >
                <UserCheck className="h-8 w-8 text-muted-foreground/40 mb-3" />
                Waiting room is currently empty.
              </motion.div>
            ) : (
              waitingList.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="rounded-xl border border-border bg-card p-4 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden flex flex-col justify-between"
                >
                  <div className="flex justify-between items-start gap-2 mb-2">
                    <div>
                      <p className="text-xs font-semibold text-muted-foreground/60 leading-none mb-1">
                        Check-in: {item.checkInTime || "Just now"}
                      </p>
                      <h4 className="text-sm font-bold text-foreground">{item.patientName}</h4>
                    </div>
                    <StatusBadge status={item.status} />
                  </div>

                  <div className="text-xs text-muted-foreground mb-3 space-y-1">
                    <p>👨‍⚕️ {item.doctorName} — {item.service}</p>
                    {item.chairId && <p>🦷 Assigned: {item.chairId}</p>}
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="xs"
                      className="flex-1 gap-1.5"
                      onClick={() => onStatusChange(item.id, "consultation-started")}
                    >
                      <Play className="h-3 w-3" /> Start Consultation
                    </Button>
                    <Button
                      variant="outline"
                      size="xs"
                      onClick={() => onStatusChange(item.id, "cancelled")}
                      className="text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20"
                    >
                      Cancel
                    </Button>
                  </div>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* RIGHT: Active Treatment Rooms */}
      <div className="lg:col-span-7 flex flex-col gap-4">
        <div className="flex items-center justify-between border-b border-border pb-3">
          <div className="flex items-center gap-2">
            <DoorOpen className="h-5 w-5 text-teal-600" />
            <h2 className="text-base font-semibold text-foreground">Active Operatory Chairs</h2>
          </div>
          <span className="text-[10px] font-black bg-teal-500/10 text-teal-600 dark:text-teal-400 px-2.5 py-0.5 rounded-full">
            {activeRooms.length} Occupied
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 min-h-[300px] content-start">
          <AnimatePresence mode="popLayout">
            {activeRooms.length === 0 ? (
              <motion.div
                key="empty-rooms"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="col-span-2 rounded-2xl border border-dashed border-border p-8 text-center text-xs text-muted-foreground flex flex-col items-center justify-center min-h-[300px]"
              >
                <Stethoscope className="h-8 w-8 text-muted-foreground/40 mb-3" />
                No active procedures at this moment.
              </motion.div>
            ) : (
              activeRooms.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="rounded-xl border border-border bg-card p-4 shadow-sm hover:border-teal-500/20 relative flex flex-col justify-between"
                >
                  <div className="mb-3">
                    <div className="flex justify-between items-center mb-2">
                      <span className="bg-teal-500/10 text-teal-600 dark:text-teal-400 text-[9px] font-black uppercase px-2 py-0.5 rounded border border-teal-500/20">
                        {item.chairId || "Chair A"}
                      </span>
                      <StatusBadge status={item.status} />
                    </div>
                    
                    <h4 className="text-sm font-bold text-foreground leading-tight">{item.patientName}</h4>
                    <p className="text-xs text-muted-foreground mt-1">👨‍⚕️ {item.doctorName}</p>
                    <p className="text-xs text-primary font-medium mt-0.5">{item.service}</p>
                  </div>

                  <div className="border-t border-border/60 pt-3 flex gap-2">
                    {item.status === "consultation-started" && (
                      <Button
                        variant="outline"
                        size="xs"
                        className="w-full gap-1"
                        onClick={() => onStatusChange(item.id, "treatment-completed")}
                      >
                        <CheckCircle className="h-3 w-3" /> Finish Treatment
                      </Button>
                    )}
                    {item.status === "treatment-completed" && (
                      <Button
                        variant="outline"
                        size="xs"
                        className="w-full gap-1"
                        onClick={() => onStatusChange(item.id, "billing-pending")}
                      >
                        <ArrowRight className="h-3 w-3" /> Send to Billing
                      </Button>
                    )}
                    {item.status === "billing-pending" && (
                      <Button
                        variant="gradient"
                        size="xs"
                        className="w-full gap-1"
                        onClick={() => onStatusChange(item.id, "completed")}
                      >
                        <CheckCircle className="h-3 w-3" /> Checkout Patient
                      </Button>
                    )}
                  </div>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
