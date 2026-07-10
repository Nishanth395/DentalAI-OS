"use client";

import { motion } from "framer-motion";
import { Clock, Layers, ArrowRight } from "lucide-react";
import { SectionContainer } from "@/components/shared/SectionContainer";
import { SectionReveal, StaggerContainer, staggerItem } from "@/components/landing/AnimationUtils";
import { Badge } from "@/components/ui/badge";

const TREATMENTS = [
  {
    id: "implants",
    name: "Dental Implants",
    category: "Restorative",
    description: "Permanent, natural-looking tooth replacement with titanium-grade precision implants and AI-guided placement.",
    duration: "2–3 visits",
    recovery: "3–6 months",
    emoji: "🦷",
    gradient: "from-blue-500/10 to-blue-600/5",
    border: "hover:border-blue-200 dark:hover:border-blue-800",
    tag: "from-blue-500 to-blue-600",
  },
  {
    id: "smile",
    name: "Smile Makeover",
    category: "Cosmetic",
    description: "Transform your smile with AI-designed veneers, composite bonding, and professional whitening treatments.",
    duration: "2–4 visits",
    recovery: "Immediate",
    emoji: "✨",
    gradient: "from-violet-500/10 to-violet-600/5",
    border: "hover:border-violet-200 dark:hover:border-violet-800",
    tag: "from-violet-500 to-violet-600",
  },
  {
    id: "rootcanal",
    name: "Root Canal",
    category: "Endodontics",
    description: "Pain-free root canal therapy with rotary instruments and laser disinfection — save your natural tooth.",
    duration: "1–2 visits",
    recovery: "2–3 days",
    emoji: "🔬",
    gradient: "from-teal-500/10 to-teal-600/5",
    border: "hover:border-teal-200 dark:hover:border-teal-800",
    tag: "from-teal-500 to-teal-600",
  },
  {
    id: "braces",
    name: "Metal Braces",
    category: "Orthodontics",
    description: "Classic metal brackets with AI-planned tooth movement tracking and smart adjustment scheduling.",
    duration: "18–24 months",
    recovery: "Ongoing",
    emoji: "📐",
    gradient: "from-amber-500/10 to-amber-600/5",
    border: "hover:border-amber-200 dark:hover:border-amber-800",
    tag: "from-amber-500 to-amber-600",
  },
  {
    id: "aligners",
    name: "Clear Aligners",
    category: "Orthodontics",
    description: "Invisible, removable aligners with digital scans and AI-generated treatment simulations before you start.",
    duration: "12–18 months",
    recovery: "None",
    emoji: "💎",
    gradient: "from-cyan-500/10 to-cyan-600/5",
    border: "hover:border-cyan-200 dark:hover:border-cyan-800",
    tag: "from-cyan-500 to-cyan-600",
  },
  {
    id: "whitening",
    name: "Teeth Whitening",
    category: "Cosmetic",
    description: "Zoom in-office whitening or custom take-home trays — brighten your smile by up to 8 shades.",
    duration: "1 visit",
    recovery: "None",
    emoji: "⚡",
    gradient: "from-yellow-500/10 to-yellow-600/5",
    border: "hover:border-yellow-200 dark:hover:border-yellow-800",
    tag: "from-yellow-400 to-amber-500",
  },
  {
    id: "kids",
    name: "Kids Dentistry",
    category: "Pediatric",
    description: "Gentle, anxiety-free dental care for children with game-based education and child-friendly environment.",
    duration: "30–45 min",
    recovery: "None",
    emoji: "🎈",
    gradient: "from-rose-500/10 to-rose-600/5",
    border: "hover:border-rose-200 dark:hover:border-rose-800",
    tag: "from-rose-400 to-rose-600",
  },
  {
    id: "gum",
    name: "Gum Care",
    category: "Periodontics",
    description: "Laser gum therapy, scaling, and periodontal maintenance to protect the foundation of your smile.",
    duration: "1–3 visits",
    recovery: "1–2 days",
    emoji: "🌿",
    gradient: "from-green-500/10 to-green-600/5",
    border: "hover:border-green-200 dark:hover:border-green-800",
    tag: "from-green-500 to-emerald-600",
  },
  {
    id: "cosmetic",
    name: "Cosmetic Dentistry",
    category: "Cosmetic",
    description: "Veneers, bonding, gum contouring, and complete aesthetic rehabilitations — artistry meets science.",
    duration: "2–6 visits",
    recovery: "Varies",
    emoji: "🎨",
    gradient: "from-indigo-500/10 to-indigo-600/5",
    border: "hover:border-indigo-200 dark:hover:border-indigo-800",
    tag: "from-indigo-500 to-indigo-600",
  },
  {
    id: "emergency",
    name: "Emergency Dentistry",
    category: "Emergency",
    description: "Same-day emergency slots available 24/7. Toothache, broken tooth, lost crown — we handle it fast.",
    duration: "Same day",
    recovery: "Immediate",
    emoji: "🚨",
    gradient: "from-red-500/10 to-red-600/5",
    border: "hover:border-red-200 dark:hover:border-red-800",
    tag: "from-red-500 to-red-600",
  },
];

export function TreatmentsSection() {
  return (
    <section
      id="services"
      className="relative py-24 md:py-32 overflow-hidden"
      aria-label="Dental Treatments"
    >
      <div className="absolute inset-0 mesh-gradient opacity-50" aria-hidden="true" />

      <SectionContainer paddingY={false} className="relative z-10">
        <SectionReveal className="text-center mb-16">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary/70 mb-3">
            Our Treatments
          </p>
          <h2 className="text-3xl md:text-5xl font-bold tracking-[-0.03em] text-foreground mb-5">
            Every treatment.{" "}
            <span className="gradient-text-secondary">Expertly delivered.</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            From preventive care to full-mouth reconstruction — every procedure backed
            by AI precision and clinical expertise.
          </p>
        </SectionReveal>

        <StaggerContainer
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4"
          staggerDelay={0.05}
        >
          {TREATMENTS.map((treatment) => (
            <motion.div
              key={treatment.id}
              variants={staggerItem}
              whileHover={{ y: -8, scale: 1.02 }}
              transition={{ duration: 0.25 }}
              className={`group relative flex flex-col rounded-2xl border border-border bg-card p-5 shadow-card hover:shadow-card-hover transition-all duration-300 overflow-hidden ${treatment.border} cursor-pointer`}
            >
              {/* Background gradient on hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${treatment.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

              <div className="relative z-10">
                {/* Emoji icon */}
                <div className="text-3xl mb-3 transition-transform duration-300 group-hover:scale-110">
                  {treatment.emoji}
                </div>

                {/* Category */}
                <p className={`text-[9px] font-bold uppercase tracking-widest bg-gradient-to-r ${treatment.tag} bg-clip-text text-transparent mb-1.5`}>
                  {treatment.category}
                </p>

                {/* Name */}
                <h3 className="text-sm font-bold text-foreground mb-2 leading-tight group-hover:text-primary transition-colors duration-200">
                  {treatment.name}
                </h3>

                {/* Description */}
                <p className="text-xs text-muted-foreground leading-relaxed mb-3 flex-1">
                  {treatment.description}
                </p>

                {/* Meta */}
                <div className="flex flex-col gap-1.5 text-[10px] text-muted-foreground mb-3">
                  <div className="flex items-center gap-1.5">
                    <Clock className="h-3 w-3 shrink-0" aria-hidden="true" />
                    <span>{treatment.duration}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Layers className="h-3 w-3 shrink-0" aria-hidden="true" />
                    <span>Recovery: {treatment.recovery}</span>
                  </div>
                </div>

                {/* Learn more */}
                <button className={`flex items-center gap-1 text-[11px] font-semibold bg-gradient-to-r ${treatment.tag} bg-clip-text text-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200`}>
                  Learn more <ArrowRight className="h-3 w-3 text-primary" aria-hidden="true" />
                </button>
              </div>
            </motion.div>
          ))}
        </StaggerContainer>
      </SectionContainer>
    </section>
  );
}
