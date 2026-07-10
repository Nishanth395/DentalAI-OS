"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Sparkles, Bot, Zap, ArrowRight, ShieldCheck, HeartPulse, History } from "lucide-react";
import { usePatientAi } from "@/contexts/PatientAiContext";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/cards/GlassCard";
import { ThemeSwitch } from "@/components/shared/ThemeSwitch";
import { AnimatedBackground } from "@/components/shared/AnimatedBackground";

export default function PatientAiWelcomePage() {
  const router = useRouter();
  const { startNewSession } = usePatientAi();

  const handleStart = () => {
    startNewSession();
    router.push("/dashboard/patient-ai/chat");
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center p-6 overflow-hidden">
      {/* Background orbs */}
      <div className="absolute inset-0 pointer-events-none z-0 opacity-40">
        <AnimatedBackground variant="mesh" />
      </div>

      <div className="w-full max-w-xl relative z-10 space-y-6">
        {/* Header Logo */}
        <div className="flex items-center justify-between px-2">
          <Link href="/dashboard" className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-primary">
              <Zap className="h-4 w-4 text-white" />
            </div>
            <span className="text-base font-bold tracking-tight text-foreground">
              Dental<span className="gradient-text">AI</span> OS
            </span>
          </Link>
          
          <div className="flex items-center gap-2">
            <Button variant="outline" size="xs" asChild leftIcon={<History className="h-3.5 w-3.5" />}>
              <Link href="/dashboard/patient-ai/history">Past Intakes</Link>
            </Button>
            <ThemeSwitch />
          </div>
        </div>

        <GlassCard padding="lg" animated className="border border-border/80 text-center space-y-6">
          <div className="flex justify-center">
            <div className="h-16 w-16 rounded-3xl bg-primary/10 text-primary flex items-center justify-center border border-primary/20 shadow-glow-primary animate-pulse">
              <Bot className="h-9 w-9" />
            </div>
          </div>

          <div className="space-y-2">
            <span className="inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-widest text-primary bg-primary/10 px-3 py-1 rounded-full border border-primary/10">
              <Sparkles className="h-3 w-3" /> Virtual Dental Assistant
            </span>
            <h1 className="text-xl sm:text-2xl font-black text-foreground tracking-tight leading-none mt-2">
              Conversational Intake Triage
            </h1>
            <p className="text-xs text-muted-foreground leading-relaxed max-w-md mx-auto">
              Welcome to DentalAI OS. Before you meet the doctor, our virtual assistant will chat with you to collect your symptoms, medical history, pain levels, and any diagnostic reports.
            </p>
          </div>

          {/* Value cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
            {[
              { title: "Smart Triage", desc: "Maps pain areas and detects dental emergencies instantly.", icon: HeartPulse, color: "text-rose-500 bg-rose-500/10" },
              { title: "Saves Doctor Time", desc: "Constructs clean intake summaries before you step into the clinic.", icon: ShieldCheck, color: "text-emerald-500 bg-emerald-500/10" },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <div key={i} className="rounded-2xl border border-border bg-card p-4 shadow-sm flex items-start gap-3">
                  <div className={`h-8 w-8 shrink-0 rounded-xl ${item.color} flex items-center justify-center`}>
                    <Icon className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-foreground">{item.title}</h4>
                    <p className="text-[10px] text-muted-foreground/80 leading-snug mt-0.5">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <Button
            variant="gradient"
            size="lg"
            className="w-full mt-4"
            onClick={handleStart}
            rightIcon={<ArrowRight className="h-4.5 w-4.5" />}
          >
            Start Conversation
          </Button>

          <p className="text-[10px] text-muted-foreground/60 leading-none">
            Takes approximately 3-4 minutes • Fully HIPAA compliant
          </p>
        </GlassCard>
      </div>
    </div>
  );
}
