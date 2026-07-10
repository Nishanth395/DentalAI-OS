"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import {
  Calendar, Users, Stethoscope, Mic, FileText, CreditCard,
  Bell, ChevronDown, ArrowRight
} from "lucide-react";
import { SectionContainer } from "@/components/shared/SectionContainer";
import { SectionReveal } from "@/components/landing/AnimationUtils";

const WORKFLOW_STEPS = [
  {
    id: 1,
    icon: Calendar,
    title: "Appointment AI",
    description: "Smart scheduling that eliminates conflicts, reduces no-shows by 40%, and auto-confirms via WhatsApp & SMS.",
    color: "from-blue-500 to-blue-600",
    glow: "rgba(59,130,246,0.3)",
    tag: "Scheduling",
  },
  {
    id: 2,
    icon: Users,
    title: "Patient AI",
    description: "360° patient profiles with complete history, risk scoring, allergy alerts, and personalized treatment plans.",
    color: "from-teal-500 to-teal-600",
    glow: "rgba(20,184,166,0.3)",
    tag: "Patient Care",
  },
  {
    id: 3,
    icon: Stethoscope,
    title: "Doctor AI",
    description: "Intelligent clinical decision support with diagnosis assistance, drug interactions, and treatment protocols.",
    color: "from-violet-500 to-violet-600",
    glow: "rgba(139,92,246,0.3)",
    tag: "Clinical",
  },
  {
    id: 4,
    icon: Mic,
    title: "Voice Recording",
    description: "Hands-free clinical documentation. Speak naturally mid-procedure and AI captures everything perfectly.",
    color: "from-rose-500 to-rose-600",
    glow: "rgba(244,63,94,0.3)",
    tag: "Voice AI",
  },
  {
    id: 5,
    icon: FileText,
    title: "Medical Notes",
    description: "Structured SOAP notes, prescription generation, and treatment summaries — all AI-generated in seconds.",
    color: "from-amber-500 to-amber-600",
    glow: "rgba(245,158,11,0.3)",
    tag: "Documentation",
  },
  {
    id: 6,
    icon: CreditCard,
    title: "Billing AI",
    description: "Automated invoice generation, insurance claims, payment reminders, and real-time revenue analytics.",
    color: "from-green-500 to-emerald-600",
    glow: "rgba(34,197,94,0.3)",
    tag: "Finance",
  },
  {
    id: 7,
    icon: Bell,
    title: "Follow-up AI",
    description: "Proactive patient re-engagement with personalized reminders, review requests, and care continuity tracking.",
    color: "from-cyan-500 to-cyan-600",
    glow: "rgba(6,182,212,0.3)",
    tag: "Retention",
  },
];

function WorkflowStep({
  step,
  index,
  total,
}: {
  step: (typeof WORKFLOW_STEPS)[0];
  index: number;
  total: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const Icon = step.icon;
  const isLast = index === total - 1;

  return (
    <motion.div
      ref={ref}
      className="relative flex gap-6 md:gap-8"
      initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.7, delay: 0.1, ease: [0.21, 0.45, 0.15, 1.0] }}
    >
      {/* Left: Number + Line */}
      <div className="flex flex-col items-center gap-0 shrink-0">
        <motion.div
          className={`relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${step.color} shadow-lg z-10`}
          animate={isInView ? { scale: [0, 1.1, 1] } : { scale: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          whileHover={{ scale: 1.1, rotate: [0, -5, 5, 0] }}
        >
          <Icon className="h-6 w-6 text-white" aria-hidden="true" />
          {/* Glow ring */}
          <motion.div
            className="absolute inset-0 rounded-2xl"
            style={{ boxShadow: `0 0 0 0px ${step.glow}` }}
            animate={isInView ? { boxShadow: [`0 0 0 0px ${step.glow}`, `0 0 0 12px transparent`] } : {}}
            transition={{ duration: 1.5, delay: 0.5, repeat: Infinity }}
          />
          {/* Step number */}
          <div className="absolute -top-2 -right-2 h-5 w-5 rounded-full bg-card border-2 border-border flex items-center justify-center">
            <span className="text-[8px] font-black text-foreground">{step.id}</span>
          </div>
        </motion.div>

        {/* Connector line */}
        {!isLast && (
          <div className="w-px flex-1 min-h-[40px] relative overflow-hidden mt-1">
            <div className="absolute inset-0 w-full h-full bg-border" />
            <motion.div
              className="absolute top-0 left-0 w-full bg-gradient-to-b from-primary to-teal-500"
              initial={{ height: "0%" }}
              animate={isInView ? { height: "100%" } : { height: "0%" }}
              transition={{ duration: 1, delay: 0.4 }}
            />
          </div>
        )}
      </div>

      {/* Right: Content */}
      <div className="pb-10 flex-1 pt-1">
        <div className="flex items-start gap-3 mb-2">
          <div className="flex flex-col">
            <div className="flex items-center gap-2 mb-1">
              <span className={`text-[10px] font-bold uppercase tracking-widest bg-gradient-to-r ${step.color} bg-clip-text text-transparent`}>
                Step {step.id}
              </span>
              <span className="text-[10px] font-semibold text-muted-foreground/60 bg-muted px-2 py-0.5 rounded-full">
                {step.tag}
              </span>
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-foreground tracking-tight">
              {step.title}
            </h3>
          </div>
        </div>
        <p className="text-muted-foreground text-base leading-relaxed max-w-lg">
          {step.description}
        </p>

        <motion.button
          className="mt-3 flex items-center gap-1 text-sm font-medium text-primary hover:gap-2 transition-all duration-200"
          whileHover={{ x: 4 }}
        >
          Learn more <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </motion.button>
      </div>
    </motion.div>
  );
}

export function AIWorkflowSection() {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden" aria-label="AI Workflow">
      {/* Background */}
      <div className="absolute inset-0 mesh-gradient" aria-hidden="true" />

      <SectionContainer paddingY={false} className="relative z-10">
        <SectionReveal className="text-center mb-20">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary/70 mb-3">
            Intelligent Automation
          </p>
          <h2 className="text-3xl md:text-5xl font-bold tracking-[-0.03em] text-foreground mb-4">
            The complete{" "}
            <span className="gradient-text">AI workflow</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
            From the moment a patient books to the moment they receive their follow-up —
            every step is intelligently automated.
          </p>
        </SectionReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left: Workflow steps */}
          <div>
            {WORKFLOW_STEPS.map((step, i) => (
              <WorkflowStep
                key={step.id}
                step={step}
                index={i}
                total={WORKFLOW_STEPS.length}
              />
            ))}
          </div>

          {/* Right: Sticky visual */}
          <div className="hidden lg:block sticky top-28">
            <WorkflowVisual />
          </div>
        </div>
      </SectionContainer>
    </section>
  );
}

function WorkflowVisual() {
  return (
    <div className="relative rounded-3xl overflow-hidden glass border border-white/30 dark:border-white/10 shadow-glass-lg p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <div className="h-2.5 w-2.5 rounded-full bg-green-500 animate-pulse" />
          <span className="text-sm font-semibold text-foreground">Live AI Pipeline</span>
        </div>
        <span className="text-xs text-muted-foreground bg-muted rounded-full px-2.5 py-1">Today, 10:30 AM</span>
      </div>

      {/* Pipeline nodes */}
      <div className="flex flex-col gap-3">
        {WORKFLOW_STEPS.map((step, i) => {
          const Icon = step.icon;
          const isActive = i < 4;
          const isCurrent = i === 3;

          return (
            <motion.div
              key={step.id}
              className={`flex items-center gap-3 rounded-xl p-3 border transition-all duration-300 ${
                isCurrent
                  ? "border-primary/30 bg-primary/5 shadow-glow-primary"
                  : isActive
                  ? "border-border bg-muted/40"
                  : "border-border/50 bg-muted/20 opacity-50"
              }`}
              animate={isCurrent ? { scale: [1, 1.01, 1] } : {}}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${step.color}`}>
                <Icon className="h-4 w-4 text-white" aria-hidden="true" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-foreground">{step.title}</p>
                <div className="flex items-center gap-2 mt-1">
                  {isActive ? (
                    <>
                      <div className="flex-1 h-1 rounded-full bg-border overflow-hidden">
                        <motion.div
                          className={`h-full rounded-full bg-gradient-to-r ${step.color}`}
                          initial={{ width: "0%" }}
                          animate={{ width: isCurrent ? "65%" : "100%" }}
                          transition={{ duration: 1.5, delay: i * 0.1 }}
                        />
                      </div>
                      <span className="text-[10px] text-muted-foreground shrink-0">
                        {isCurrent ? "65%" : "Done"}
                      </span>
                    </>
                  ) : (
                    <span className="text-[10px] text-muted-foreground">Queued</span>
                  )}
                </div>
              </div>
              {isActive && !isCurrent && (
                <div className="h-5 w-5 rounded-full bg-green-500 flex items-center justify-center shrink-0">
                  <svg className="h-2.5 w-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              )}
              {isCurrent && (
                <motion.div
                  className="h-2 w-2 rounded-full bg-primary shrink-0"
                  animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                />
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Footer metrics */}
      <div className="mt-5 pt-4 border-t border-border grid grid-cols-3 gap-3">
        {[
          { label: "Time Saved", value: "3.2h", color: "text-blue-600" },
          { label: "Accuracy", value: "99.1%", color: "text-green-600" },
          { label: "Steps Done", value: "4/7", color: "text-violet-600" },
        ].map(({ label, value, color }) => (
          <div key={label} className="text-center">
            <p className={`text-base font-black ${color}`}>{value}</p>
            <p className="text-[10px] text-muted-foreground">{label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
