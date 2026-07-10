"use client";

import { motion } from "framer-motion";
import { Brain, Database, Cloud, MessageSquare, ShieldCheck, Activity, CreditCard, Mic } from "lucide-react";
import { SectionContainer } from "@/components/shared/SectionContainer";
import { SectionReveal, StaggerContainer, staggerItem } from "@/components/landing/AnimationUtils";

const TECH_ITEMS = [
  {
    icon: Brain,
    title: "Clinical AI Engine",
    description: "Advanced deep learning models trained on 1M+ dental clinical datasets for ultra-high diagnostics precision.",
    color: "from-blue-500 to-indigo-500",
    lightBg: "bg-blue-500/10 text-blue-500",
  },
  {
    icon: Database,
    title: "Digital Records",
    description: "Cloud-native, instantly indexable electronic health records (EHR) supporting rapid retrieval and audits.",
    color: "from-teal-500 to-cyan-500",
    lightBg: "bg-teal-500/10 text-teal-500",
  },
  {
    icon: Cloud,
    title: "Scalable Cloud Core",
    description: "Highly available microservices architecture deployed globally, guaranteeing 99.99% uptime SLA.",
    color: "from-violet-500 to-purple-500",
    lightBg: "bg-violet-500/10 text-violet-500",
  },
  {
    icon: Mic,
    title: "Voice AI & Dictation",
    description: "Specialized clinical speech recognition filtering background surgical noise with high transcription accuracy.",
    color: "from-rose-500 to-pink-500",
    lightBg: "bg-rose-500/10 text-rose-500",
  },
  {
    icon: ShieldCheck,
    title: "Secure Encrypted Vault",
    description: "End-to-end encryption for patient files with zero-knowledge keys, matching HIPAA and local standards.",
    color: "from-green-500 to-emerald-500",
    lightBg: "bg-green-500/10 text-green-500",
  },
  {
    icon: MessageSquare,
    title: "WhatsApp Integration",
    description: "Automated direct patient communication loops for reminders, check-ins, and follow-ups over WhatsApp Business.",
    color: "from-emerald-600 to-green-500",
    lightBg: "bg-emerald-500/10 text-emerald-500",
  },
  {
    icon: CreditCard,
    title: "Smart Payments Gateway",
    description: "Integrated UPI, card processing, and invoice links providing modern, frictionless payment options.",
    color: "from-amber-500 to-orange-500",
    lightBg: "bg-amber-500/10 text-amber-500",
  },
  {
    icon: Activity,
    title: "Real-time Analytics Pipeline",
    description: "In-memory telemetry processing translating operations, patient queues, and P&L into live graphs.",
    color: "from-cyan-500 to-sky-500",
    lightBg: "bg-cyan-500/10 text-cyan-500",
  },
];

export function TechnologySection() {
  return (
    <section className="relative py-24 md:py-32 bg-card/50 overflow-hidden border-y border-border" aria-label="Technology Stack">
      <div className="absolute inset-0 z-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full opacity-[0.02] bg-gradient-primary" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full opacity-[0.02] bg-secondary" />
      </div>

      <SectionContainer paddingY={false} className="relative z-10">
        <SectionReveal className="text-center mb-16">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary/70 mb-3">
            Technology Stack
          </p>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground">
            Built on a <span className="gradient-text">foundation of innovation</span>
          </h2>
          <p className="mt-4 text-muted-foreground text-lg max-w-2xl mx-auto">
            DentalAI OS integrates bleeding-edge clinical tech, secure data management, and frictionless patient automation.
          </p>
        </SectionReveal>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TECH_ITEMS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                variants={staggerItem}
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ duration: 0.25 }}
                className="group relative flex flex-col p-6 rounded-2xl border border-border bg-card shadow-card hover:shadow-card-hover hover:border-primary/20 transition-all duration-300 overflow-hidden cursor-pointer"
              >
                <div className={`mb-5 flex h-12 w-12 items-center justify-center rounded-xl ${item.lightBg} transition-transform duration-300 group-hover:scale-110`}>
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>

                <h3 className="text-base font-bold text-foreground mb-2 group-hover:text-primary transition-colors duration-200">
                  {item.title}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed flex-grow">
                  {item.description}
                </p>

                <div className={`absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r ${item.color} scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left`} />
              </motion.div>
            );
          })}
        </StaggerContainer>
      </SectionContainer>
    </section>
  );
}
