"use client";

import * as React from "react";
import Link from "next/link";
import { CheckCircle, ShieldCheck, Calendar, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/cards/GlassCard";
import { AnimatedBackground } from "@/components/shared/AnimatedBackground";

export default function IntakeCompletedPage() {
  return (
    <div className="min-h-screen relative flex items-center justify-center p-6 overflow-hidden">
      {/* Background orbs */}
      <div className="absolute inset-0 pointer-events-none z-0 opacity-40">
        <AnimatedBackground variant="mesh" />
      </div>

      <div className="w-full max-w-md relative z-10">
        <GlassCard padding="lg" animated className="border border-border/80 text-center space-y-6">
          <div className="flex justify-center">
            <div className="h-16 w-16 rounded-full bg-green-500/10 text-green-500 flex items-center justify-center border border-green-500/20 shadow-glow-primary animate-pulse">
              <CheckCircle className="h-10 w-10" />
            </div>
          </div>

          <div className="space-y-2">
            <h1 className="text-xl font-black text-foreground">Intake Completed Successfully!</h1>
            <p className="text-xs text-muted-foreground leading-relaxed max-w-sm mx-auto">
              Your clinical triage file has been compiled and synced to the receptionist console. You are ready to see the doctor.
            </p>
          </div>

          <div className="rounded-2xl border border-border p-4 bg-muted/20 text-xs text-muted-foreground space-y-2 text-left">
            <p className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-emerald-500 shrink-0" />
              <span>Registered in Clinic Queue</span>
            </p>
            <p className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-emerald-500 shrink-0" />
              <span>Audit logs sent to doctor dashboard</span>
            </p>
          </div>

          <div className="flex flex-col gap-2 pt-2">
            <Button variant="gradient" size="lg" asChild>
              <Link href="/dashboard/appointments">Go to Appointments Hub</Link>
            </Button>

            <Button variant="outline" size="lg" asChild leftIcon={<Calendar className="h-4 w-4" />}>
              <Link href="/dashboard/book-appointment">Book Another Slot</Link>
            </Button>
          </div>

          <p className="text-[10px] text-muted-foreground/60 leading-none">
            Thank you for checking in with DentalAI OS.
          </p>
        </GlassCard>
      </div>
    </div>
  );
}
