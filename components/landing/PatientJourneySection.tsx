"use client";

import { motion } from "framer-motion";
import { Calendar, UserCheck, Stethoscope, Mic, Clipboard, CreditCard, HeartHandshake } from "lucide-react";
import { SectionContainer } from "@/components/shared/SectionContainer";
import { SectionReveal, StaggerContainer, staggerItem } from "@/components/landing/AnimationUtils";

const JOURNEY_STEPS = [
  {
    step: "01",
    title: "Book",
    icon: Calendar,
    description: "Book an appointment online in seconds, with instant AI-driven schedule optimization.",
    color: "from-blue-500 to-blue-600",
    lightBg: "bg-blue-500/10 text-blue-500",
  },
  {
    step: "02",
    title: "Visit",
    icon: UserCheck,
    description: "Fast check-in at the reception via QR code. Patient record loads instantly in the background.",
    color: "from-teal-500 to-teal-600",
    lightBg: "bg-teal-500/10 text-teal-500",
  },
  {
    step: "03",
    title: "Consultation",
    icon: Stethoscope,
    description: "Doctor AI assists in diagnostic evaluation, cross-referencing past clinical patterns.",
    color: "from-violet-500 to-violet-600",
    lightBg: "bg-violet-500/10 text-violet-500",
  },
  {
    step: "04",
    title: "AI Notes",
    icon: Mic,
    description: "Natural conversation is recorded and transcribed automatically into clean SOAP notes.",
    color: "from-rose-500 to-rose-600",
    lightBg: "bg-rose-500/10 text-rose-500",
  },
  {
    step: "05",
    title: "Treatment",
    icon: Clipboard,
    description: "Precisely executed procedure guided by digital simulations and treatment workflows.",
    color: "from-amber-500 to-amber-600",
    lightBg: "bg-amber-500/10 text-amber-500",
  },
  {
    step: "06",
    title: "Billing",
    icon: CreditCard,
    description: "AI notes generate invoices instantly. Convenient payment via custom text-to-pay link.",
    color: "from-green-500 to-emerald-600",
    lightBg: "bg-green-500/10 text-green-500",
  },
  {
    step: "07",
    title: "Follow-up",
    icon: HeartHandshake,
    description: "Proactive AI wellness checks, post-op instructions, and recall reminder scheduling.",
    color: "from-cyan-500 to-sky-500",
    lightBg: "bg-cyan-500/10 text-cyan-500",
  },
];

export function PatientJourneySection() {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden" aria-label="Patient Journey">
      <div className="absolute inset-0 z-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-1/2 left-0 w-[600px] h-[600px] rounded-full opacity-[0.02] bg-gradient-primary" />
      </div>

      <SectionContainer paddingY={false} className="relative z-10">
        <SectionReveal className="text-center mb-20">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary/70 mb-3">
            Patient Experience
          </p>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground">
            A frictionless <span className="gradient-text">patient journey</span>
          </h2>
          <p className="mt-4 text-muted-foreground text-lg max-w-2xl mx-auto">
            From the initial online booking to continuous wellness follow-ups, every phase of patient engagement is beautifully integrated.
          </p>
        </SectionReveal>

        {/* Horizontal journey for large screens, vertical for small screens */}
        <div className="relative">
          {/* Connector line for large screens */}
          <div className="absolute top-12 left-10 right-10 h-0.5 bg-gradient-to-r from-blue-500 via-violet-500 to-green-500 hidden xl:block opacity-30 z-0" aria-hidden="true" />
          
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-7 gap-6 relative z-10">
            {JOURNEY_STEPS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.step}
                  variants={staggerItem}
                  whileHover={{ y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="group flex flex-col items-center xl:items-start text-center xl:text-left rounded-2xl border border-border bg-card p-5 shadow-card hover:shadow-card-hover transition-all duration-300"
                >
                  {/* Step bubble */}
                  <div className="flex items-center justify-between w-full mb-4">
                    <span className="text-[10px] font-bold font-mono text-muted-foreground/60">
                      STEP {item.step}
                    </span>
                    <span className={`text-[10px] font-bold uppercase tracking-widest bg-gradient-to-r ${item.color} bg-clip-text text-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200`}>
                      {item.title}
                    </span>
                  </div>

                  {/* Icon */}
                  <div className={`mb-4 flex h-14 w-14 items-center justify-center rounded-2xl ${item.lightBg} transition-transform duration-300 group-hover:scale-110 shadow-sm`}>
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>

                  {/* Details */}
                  <h3 className="text-base font-bold text-foreground mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed flex-grow">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </StaggerContainer>
        </div>
      </SectionContainer>
    </section>
  );
}
