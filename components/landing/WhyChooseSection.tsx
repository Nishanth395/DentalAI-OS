"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Monitor, Smartphone, UserCheck, HeartPulse, Brain,
  DollarSign, Phone, CheckCircle2
} from "lucide-react";
import { SectionContainer } from "@/components/shared/SectionContainer";
import { SectionReveal } from "@/components/landing/AnimationUtils";

const WHY_ITEMS = [
  {
    icon: Monitor,
    title: "Modern Equipment",
    description:
      "Digital X-rays, 3D CBCT scans, intraoral cameras, and laser systems — all connected through our AI platform for precise diagnostics.",
    color: "from-blue-500 to-blue-600",
    lightBg: "bg-blue-50 dark:bg-blue-950/50",
    iconColor: "text-blue-600 dark:text-blue-400",
    stat: "4x faster diagnosis",
  },
  {
    icon: Smartphone,
    title: "Digital Dentistry",
    description:
      "CAD/CAM same-day crowns, digital impressions, and 3D smile design — treatment planning visualized before you begin.",
    color: "from-teal-500 to-teal-600",
    lightBg: "bg-teal-50 dark:bg-teal-950/50",
    iconColor: "text-teal-600 dark:text-teal-400",
    stat: "Same-day crowns",
  },
  {
    icon: UserCheck,
    title: "Experienced Doctors",
    description:
      "MDS-qualified specialists with 10–20 years of clinical experience, continuous AI-assisted learning, and global CE credentials.",
    color: "from-violet-500 to-violet-600",
    lightBg: "bg-violet-50 dark:bg-violet-950/50",
    iconColor: "text-violet-600 dark:text-violet-400",
    stat: "48+ specialists",
  },
  {
    icon: HeartPulse,
    title: "Pain-Free Procedures",
    description:
      "Computer-controlled anesthesia, sedation dentistry, and AI-monitored vitals ensure every visit is comfortable and anxiety-free.",
    color: "from-rose-500 to-rose-600",
    lightBg: "bg-rose-50 dark:bg-rose-950/50",
    iconColor: "text-rose-600 dark:text-rose-400",
    stat: "Zero-pain guarantee",
  },
  {
    icon: Brain,
    title: "AI-Powered Care",
    description:
      "Every clinical decision is backed by AI — from diagnosis to treatment planning, documentation, billing, and post-care follow-up.",
    color: "from-amber-500 to-amber-600",
    lightBg: "bg-amber-50 dark:bg-amber-950/50",
    iconColor: "text-amber-600 dark:text-amber-400",
    stat: "99.1% accuracy",
  },
  {
    icon: DollarSign,
    title: "Transparent Pricing",
    description:
      "No hidden costs, no upsells. AI-generated treatment quotes are fixed, detailed, and shared before any procedure begins.",
    color: "from-green-500 to-emerald-600",
    lightBg: "bg-green-50 dark:bg-green-950/50",
    iconColor: "text-green-600 dark:text-green-400",
    stat: "0 hidden fees",
  },
  {
    icon: Phone,
    title: "Emergency Support",
    description:
      "24/7 AI triage and same-day emergency appointments. Our on-call doctor and AI system assess severity and respond immediately.",
    color: "from-red-500 to-red-600",
    lightBg: "bg-red-50 dark:bg-red-950/50",
    iconColor: "text-red-600 dark:text-red-400",
    stat: "24/7 available",
  },
];

function WhyCard({
  item,
  index,
}: {
  item: (typeof WHY_ITEMS)[0];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const Icon = item.icon;
  const isLeft = index % 2 === 0;

  return (
    <motion.div
      ref={ref}
      className="relative flex gap-6 md:gap-8 group"
      initial={{ opacity: 0, x: isLeft ? -30 : 30 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.1, ease: [0.21, 0.45, 0.15, 1.0] }}
    >
      {/* Icon */}
      <div className="shrink-0">
        <motion.div
          className={`flex h-14 w-14 items-center justify-center rounded-2xl ${item.lightBg} border border-border group-hover:scale-110 transition-transform duration-300`}
          whileHover={{ rotate: [0, -5, 5, 0] }}
          transition={{ duration: 0.4 }}
        >
          <Icon className={`h-7 w-7 ${item.iconColor}`} aria-hidden="true" />
        </motion.div>
      </div>

      {/* Content */}
      <div className="flex-1 pb-8">
        <div className="flex items-start justify-between gap-3 mb-2">
          <h3 className="text-lg font-bold text-foreground leading-tight">{item.title}</h3>
          <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full shrink-0 bg-gradient-to-r ${item.color} text-white`}>
            {item.stat}
          </span>
        </div>
        <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
      </div>
    </motion.div>
  );
}

export function WhyChooseSection() {
  return (
    <section
      className="relative py-24 md:py-32 bg-card overflow-hidden"
      aria-label="Why Choose Us"
    >
      <div className="absolute inset-0" aria-hidden="true">
        <div className="absolute top-0 left-0 w-[500px] h-[500px] rounded-full opacity-[0.04] blur-3xl bg-gradient-primary" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full opacity-[0.03] blur-3xl bg-secondary" />
      </div>

      <SectionContainer paddingY={false} className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 xl:gap-24 items-start">

          {/* Left: Heading + visual */}
          <div className="lg:sticky lg:top-28">
            <SectionReveal>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary/70 mb-3">
                Why DentalAI OS
              </p>
              <h2 className="text-3xl md:text-5xl font-bold tracking-[-0.03em] text-foreground mb-5 leading-tight">
                The clinic patients{" "}
                <span className="gradient-text">choose twice</span>
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                We don&apos;t just treat teeth — we deliver an experience so exceptional
                that patients actively refer their families and friends.
              </p>

              {/* Trust badges */}
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: "NABH Accredited", icon: "🏥" },
                  { label: "ISO 9001:2015", icon: "📋" },
                  { label: "ADA Member", icon: "🦷" },
                  { label: "IDA Certified", icon: "✅" },
                ].map(({ label, icon }) => (
                  <div
                    key={label}
                    className="flex items-center gap-2 rounded-xl border border-border bg-muted/40 px-3 py-2.5"
                  >
                    <span className="text-lg">{icon}</span>
                    <span className="text-xs font-semibold text-foreground">{label}</span>
                  </div>
                ))}
              </div>
            </SectionReveal>
          </div>

          {/* Right: Timeline items */}
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-7 top-7 bottom-7 w-px bg-gradient-to-b from-border via-primary/30 to-border" aria-hidden="true" />

            <div className="flex flex-col gap-0">
              {WHY_ITEMS.map((item, index) => (
                <WhyCard key={item.title} item={item} index={index} />
              ))}
            </div>
          </div>
        </div>
      </SectionContainer>
    </section>
  );
}
