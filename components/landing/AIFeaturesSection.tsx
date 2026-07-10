"use client";

import { motion } from "framer-motion";
import {
  Calendar, Users, Stethoscope, CreditCard, Mic, FileText,
  BarChart3, Bell, ArrowRight, Sparkles
} from "lucide-react";
import { SectionContainer } from "@/components/shared/SectionContainer";
import { SectionReveal, StaggerContainer, staggerItem } from "@/components/landing/AnimationUtils";

const AI_FEATURES = [
  {
    icon: Calendar,
    title: "Appointment AI",
    description:
      "Eliminate scheduling chaos. AI predicts appointment durations, prevents double-booking, auto-confirms, and sends intelligent reminders via WhatsApp, SMS, and email.",
    color: "from-blue-500 to-blue-600",
    lightBg: "bg-blue-50 dark:bg-blue-950/40",
    iconColor: "text-blue-600 dark:text-blue-400",
    tag: "Core",
    highlights: ["Smart Scheduling", "WhatsApp Integration", "No-show Reduction"],
  },
  {
    icon: Users,
    title: "Patient AI",
    description:
      "Build deep, continuous patient relationships. AI synthesizes visit history, tracks treatment progress, flags risks, and personalizes every touchpoint.",
    color: "from-teal-500 to-teal-600",
    lightBg: "bg-teal-50 dark:bg-teal-950/40",
    iconColor: "text-teal-600 dark:text-teal-400",
    tag: "Core",
    highlights: ["360° Profiles", "Risk Scoring", "Care Continuity"],
  },
  {
    icon: Stethoscope,
    title: "Doctor AI",
    description:
      "Empower clinicians with AI-powered decision support. Get diagnosis suggestions, drug interaction alerts, and evidence-based treatment protocols instantly.",
    color: "from-violet-500 to-violet-600",
    lightBg: "bg-violet-50 dark:bg-violet-950/40",
    iconColor: "text-violet-600 dark:text-violet-400",
    tag: "Clinical",
    highlights: ["Diagnosis Assist", "Drug Alerts", "Protocol Library"],
  },
  {
    icon: CreditCard,
    title: "Billing AI",
    description:
      "End revenue leakage forever. Auto-generate invoices, file insurance claims, send smart payment reminders, and get real-time P&L dashboards.",
    color: "from-green-500 to-emerald-600",
    lightBg: "bg-green-50 dark:bg-green-950/40",
    iconColor: "text-green-600 dark:text-green-400",
    tag: "Finance",
    highlights: ["Auto Invoicing", "Insurance Claims", "Revenue Analytics"],
  },
  {
    icon: Mic,
    title: "Voice Recorder",
    description:
      "Document without lifting a finger. Our clinical-grade voice AI captures procedures in real-time, even in loud operatory environments.",
    color: "from-rose-500 to-rose-600",
    lightBg: "bg-rose-50 dark:bg-rose-950/40",
    iconColor: "text-rose-600 dark:text-rose-400",
    tag: "Voice AI",
    highlights: ["Hands-Free Docs", "Noise Cancellation", "Real-Time Capture"],
  },
  {
    icon: FileText,
    title: "Medical Notes",
    description:
      "AI transforms your dictation into structured SOAP notes, prescriptions, and referral letters — reviewed and ready to sign in under 30 seconds.",
    color: "from-amber-500 to-amber-600",
    lightBg: "bg-amber-50 dark:bg-amber-950/40",
    iconColor: "text-amber-600 dark:text-amber-400",
    tag: "Documentation",
    highlights: ["SOAP Notes", "Prescriptions", "Referral Letters"],
  },
  {
    icon: BarChart3,
    title: "Analytics",
    description:
      "Turn clinic data into competitive advantage. Interactive dashboards reveal patient trends, revenue patterns, and operational bottlenecks before they hurt you.",
    color: "from-cyan-500 to-cyan-600",
    lightBg: "bg-cyan-50 dark:bg-cyan-950/40",
    iconColor: "text-cyan-600 dark:text-cyan-400",
    tag: "Insights",
    highlights: ["Revenue Trends", "Patient Analytics", "Doctor Performance"],
  },
  {
    icon: Bell,
    title: "Follow-up AI",
    description:
      "Never lose a patient to silence. AI schedules post-treatment check-ins, recall reminders, review requests, and birthday greetings automatically.",
    color: "from-indigo-500 to-indigo-600",
    lightBg: "bg-indigo-50 dark:bg-indigo-950/40",
    iconColor: "text-indigo-600 dark:text-indigo-400",
    tag: "Retention",
    highlights: ["Recall Reminders", "Review Requests", "Re-engagement"],
  },
];

export function AIFeaturesSection() {
  return (
    <section
      id="features"
      className="relative py-24 md:py-32 bg-card overflow-hidden"
      aria-label="AI Features"
    >
      {/* Decorative background */}
      <div className="absolute inset-0" aria-hidden="true">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full opacity-5 blur-3xl bg-gradient-primary" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full opacity-5 blur-3xl bg-secondary" />
      </div>

      <SectionContainer paddingY={false} className="relative z-10">
        <SectionReveal className="text-center mb-16">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary/70 mb-3">
            AI Modules
          </p>
          <h2 className="text-3xl md:text-5xl font-bold tracking-[-0.03em] text-foreground mb-5">
            8 AI modules.{" "}
            <span className="gradient-text">One platform.</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
            Each module is a precision-engineered AI system that eliminates an entire category
            of manual work, so your team can focus on patients.
          </p>
        </SectionReveal>

        <StaggerContainer
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5"
          staggerDelay={0.06}
        >
          {AI_FEATURES.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                variants={staggerItem}
                whileHover={{ y: -8, scale: 1.01 }}
                transition={{ duration: 0.3 }}
                className="group relative flex flex-col rounded-2xl border border-border bg-background p-6 shadow-card hover:shadow-glass-md hover:border-primary/20 transition-all duration-300 overflow-hidden cursor-pointer"
              >
                {/* Gradient hover fill */}
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-[0.04] transition-opacity duration-300 rounded-2xl`}
                />

                {/* Tag */}
                <div className="flex items-center justify-between mb-5">
                  <span className={`text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full border ${
                    i < 4
                      ? "text-primary/80 bg-primary/8 border-primary/15"
                      : "text-muted-foreground bg-muted border-border"
                  }`}>
                    {feature.tag}
                  </span>
                  {i < 2 && (
                    <span className="flex items-center gap-1 text-[9px] font-bold text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/40 px-2 py-0.5 rounded-full">
                      <Sparkles className="h-2.5 w-2.5" />
                      Popular
                    </span>
                  )}
                </div>

                {/* Icon */}
                <div
                  className={`mb-4 flex h-14 w-14 items-center justify-center rounded-2xl ${feature.lightBg} transition-transform duration-300 group-hover:scale-110`}
                >
                  <Icon className={`h-7 w-7 ${feature.iconColor}`} aria-hidden="true" />
                </div>

                {/* Title */}
                <h3 className="text-lg font-bold text-foreground mb-2.5 leading-tight">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1">
                  {feature.description}
                </p>

                {/* Feature highlights */}
                <ul className="flex flex-col gap-1.5 mb-4">
                  {feature.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2 text-xs text-muted-foreground">
                      <div className={`h-1.5 w-1.5 rounded-full bg-gradient-to-br ${feature.color} shrink-0`} />
                      {h}
                    </li>
                  ))}
                </ul>

                {/* Learn more */}
                <motion.div
                  className={`flex items-center gap-1.5 text-sm font-semibold bg-gradient-to-r ${feature.color} bg-clip-text text-transparent`}
                  whileHover={{ x: 4 }}
                >
                  Explore module
                  <ArrowRight className={`h-3.5 w-3.5 ${feature.iconColor} opacity-80`} aria-hidden="true" />
                </motion.div>

                {/* Bottom border gradient on hover */}
                <div
                  className={`absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r ${feature.color} scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left`}
                />
              </motion.div>
            );
          })}
        </StaggerContainer>
      </SectionContainer>
    </section>
  );
}
