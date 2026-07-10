"use client";

import { Users, TrendingUp, Star, Award, Clock, Heart } from "lucide-react";
import { SectionContainer } from "@/components/shared/SectionContainer";
import { AnimatedCounter } from "@/components/landing/AnimatedCounter";
import { SectionReveal, StaggerContainer, staggerItem } from "@/components/landing/AnimationUtils";
import { motion } from "framer-motion";

const STATS = [
  {
    icon: Users,
    end: 12000,
    suffix: "+",
    label: "Happy Patients",
    description: "Served across all specialties",
    color: "text-blue-600 dark:text-blue-400",
    bg: "bg-blue-50 dark:bg-blue-950/60",
  },
  {
    icon: TrendingUp,
    end: 45000,
    suffix: "+",
    label: "Treatments Done",
    description: "Successful procedures completed",
    color: "text-teal-600 dark:text-teal-400",
    bg: "bg-teal-50 dark:bg-teal-950/60",
  },
  {
    icon: Heart,
    end: 98,
    suffix: "%",
    label: "Success Rate",
    description: "AI-verified treatment outcomes",
    color: "text-green-600 dark:text-green-400",
    bg: "bg-green-50 dark:bg-green-950/60",
  },
  {
    icon: Clock,
    end: 15,
    suffix: "+",
    label: "Years Experience",
    description: "Trusted since 2009",
    color: "text-amber-600 dark:text-amber-400",
    bg: "bg-amber-50 dark:bg-amber-950/60",
  },
  {
    icon: Award,
    end: 48,
    suffix: "+",
    label: "Expert Doctors",
    description: "Specialist & super-specialist",
    color: "text-violet-600 dark:text-violet-400",
    bg: "bg-violet-50 dark:bg-violet-950/60",
  },
  {
    icon: Star,
    end: 4.9,
    suffix: "/5",
    label: "Google Rating",
    description: "Based on 2,400+ reviews",
    color: "text-rose-600 dark:text-rose-400",
    bg: "bg-rose-50 dark:bg-rose-950/60",
    decimals: 1,
  },
];

export function StatisticsSection() {
  return (
    <section className="relative overflow-hidden bg-card border-y border-border py-20" aria-label="Statistics">
      {/* Subtle background */}
      <div className="absolute inset-0 mesh-gradient opacity-60" aria-hidden="true" />

      <SectionContainer paddingY={false} className="relative z-10">
        <SectionReveal className="text-center mb-14">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary/70 mb-3">
            Proven Results
          </p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
            Numbers that speak{" "}
            <span className="gradient-text">louder than words</span>
          </h2>
          <p className="mt-4 text-muted-foreground text-lg max-w-xl mx-auto">
            Every metric reflects our commitment to clinical excellence, powered by AI.
          </p>
        </SectionReveal>

        <StaggerContainer className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 lg:gap-6">
          {STATS.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                variants={staggerItem}
                whileHover={{ y: -6, scale: 1.02 }}
                transition={{ duration: 0.25 }}
                className="group relative flex flex-col items-center text-center rounded-2xl border border-border bg-card p-6 shadow-card hover:shadow-card-hover transition-shadow duration-300"
              >
                {/* Icon */}
                <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-2xl ${stat.bg} transition-transform duration-300 group-hover:scale-110`}>
                  <Icon className={`h-6 w-6 ${stat.color}`} aria-hidden="true" />
                </div>

                {/* Counter */}
                <div className={`text-3xl md:text-4xl font-black tracking-tight mb-1 ${stat.color}`}>
                  <AnimatedCounter
                    end={stat.end}
                    suffix={stat.suffix}
                    decimals={stat.decimals ?? 0}
                    duration={2.2}
                  />
                </div>

                <p className="text-sm font-semibold text-foreground mb-1">{stat.label}</p>
                <p className="text-[11px] text-muted-foreground leading-tight">{stat.description}</p>

                {/* Glow on hover */}
                <div className={`absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none`}
                  style={{ boxShadow: "inset 0 0 40px rgba(37,99,235,0.04)" }}
                />
              </motion.div>
            );
          })}
        </StaggerContainer>
      </SectionContainer>
    </section>
  );
}
