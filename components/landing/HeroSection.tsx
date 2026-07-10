"use client";

import Link from "next/link";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import {
  ArrowRight, Play, Zap, Brain, Calendar, FileText,
  Shield, Activity, Star, CheckCircle2, Sparkles
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SectionContainer } from "@/components/shared/SectionContainer";

// Floating UI elements that simulate an AI dental dashboard
const FLOATING_CARDS = [
  {
    id: "appt",
    icon: Calendar,
    label: "Appointment AI",
    value: "Next: 10:30 AM",
    color: "from-blue-500 to-blue-600",
    delay: 0,
    x: "-translate-x-2",
    top: "top-8",
    right: "right-4",
  },
  {
    id: "ai",
    icon: Brain,
    label: "AI Analysis",
    value: "98.4% Accuracy",
    color: "from-teal-500 to-teal-600",
    delay: 0.3,
    top: "top-40",
    right: "right-0",
  },
  {
    id: "patient",
    icon: Activity,
    label: "Patient Score",
    value: "Excellent",
    color: "from-green-500 to-emerald-600",
    delay: 0.6,
    top: "bottom-40",
    right: "right-6",
  },
  {
    id: "billing",
    icon: FileText,
    label: "Billing AI",
    value: "₹12,400 Processed",
    color: "from-violet-500 to-purple-600",
    delay: 0.9,
    top: "bottom-16",
    right: "right-0",
  },
];

const BADGES = [
  { label: "HIPAA Compliant", color: "bg-green-50 text-green-700 border-green-200 dark:bg-green-950 dark:text-green-400" },
  { label: "ISO 27001", color: "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950 dark:text-blue-400" },
  { label: "AI Certified", color: "bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-950 dark:text-purple-400" },
];

export function HeroSection() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-[100dvh] flex items-center overflow-hidden"
      aria-label="Hero section"
    >
      {/* Background */}
      <div className="absolute inset-0 z-0" aria-hidden="true">
        {/* Gradient base */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-blue-50/30 to-teal-50/20 dark:from-slate-950 dark:via-blue-950/30 dark:to-teal-950/20" />

        {/* Animated orbs */}
        <motion.div
          className="absolute -top-32 -right-32 w-[700px] h-[700px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(37,99,235,0.12) 0%, transparent 70%)",
          }}
          animate={{ scale: [1, 1.08, 1], x: [0, 30, 0], y: [0, -20, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -bottom-32 -left-32 w-[600px] h-[600px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(13,148,136,0.10) 0%, transparent 70%)",
          }}
          animate={{ scale: [1, 1.12, 1], x: [0, -20, 0], y: [0, 20, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 4 }}
        />

        {/* Grid */}
        <div
          className="absolute inset-0 opacity-[0.025] dark:opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(37,99,235,1) 1px, transparent 1px), linear-gradient(90deg, rgba(37,99,235,1) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />

        {/* Floating particles */}
        {mounted && Array.from({ length: 18 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-blue-400/30 dark:bg-blue-400/20"
            style={{
              width: Math.random() * 4 + 2,
              height: Math.random() * 4 + 2,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30 - Math.random() * 40, 0],
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: 4 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Content */}
      <motion.div style={{ y: heroY, opacity: heroOpacity }} className="relative z-10 w-full">
        <SectionContainer paddingY={false} className="py-24 md:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-20 items-center">

            {/* ---- LEFT: Text ---- */}
            <div className="flex flex-col">
              {/* Trust badges */}
              <motion.div
                className="flex flex-wrap gap-2 mb-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.6 }}
              >
                {BADGES.map((b) => (
                  <span
                    key={b.label}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold ${b.color}`}
                  >
                    <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                    {b.label}
                  </span>
                ))}
              </motion.div>

              {/* Eyebrow */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15, duration: 0.6 }}
              >
                <Badge variant="default" dot className="mb-5 px-4 py-1.5 text-xs font-semibold gap-2">
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                  Now in Private Beta — Join 200+ Leading Clinics
                </Badge>
              </motion.div>

              {/* Headline */}
              <motion.h1
                className="text-[2.6rem] md:text-[3.4rem] xl:text-[4rem] font-bold leading-[1.06] tracking-[-0.04em] text-foreground mb-6"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.7, ease: [0.21, 0.45, 0.15, 1.0] }}
              >
                AI-Powered{" "}
                <span className="gradient-text">Dentistry</span>{" "}
                <br className="hidden sm:block" />
                for{" "}
                <span className="relative inline-block">
                  Modern Smiles
                  <motion.span
                    className="absolute -bottom-2 left-0 right-0 h-1 rounded-full bg-gradient-to-r from-blue-500 to-teal-500"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: 0.9, duration: 0.6 }}
                  />
                </span>
              </motion.h1>

              {/* Subheadline */}
              <motion.p
                className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-xl mb-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
              >
                Experience intelligent appointments, AI-assisted consultations, automated
                documentation, digital billing, and proactive follow-up care — all in one
                unified operating system.
              </motion.p>

              {/* CTA buttons */}
              <motion.div
                className="flex flex-wrap items-center gap-4 mb-10"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
              >
                <Button
                  variant="gradient"
                  size="xl"
                  asChild
                  className="relative group overflow-hidden shadow-glow-primary"
                  rightIcon={<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />}
                >
                  <Link href="/register">
                    <motion.span
                      className="absolute inset-0 bg-white/10 rounded-xl"
                      initial={{ opacity: 0 }}
                      whileHover={{ opacity: 1 }}
                      transition={{ duration: 0.2 }}
                    />
                    Book Appointment
                  </Link>
                </Button>
                <Button
                  variant="outline"
                  size="xl"
                  className="group gap-3"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors">
                    <Play className="h-3.5 w-3.5 text-primary ml-0.5" aria-hidden="true" />
                  </span>
                  Watch Demo
                </Button>
              </motion.div>

              {/* Social proof */}
              <motion.div
                className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6, duration: 0.6 }}
              >
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-2">
                    {["DS", "RK", "AP", "MM", "SN"].map((initials) => (
                      <div
                        key={initials}
                        className="h-8 w-8 rounded-full bg-gradient-primary border-2 border-background flex items-center justify-center text-[9px] font-bold text-white"
                        aria-hidden="true"
                      >
                        {initials}
                      </div>
                    ))}
                  </div>
                  <span><strong className="text-foreground">2,000+</strong> patients served</span>
                </div>
                <div className="flex items-center gap-1.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" aria-hidden="true" />
                  ))}
                  <span><strong className="text-foreground">4.9</strong>/5 on Google</span>
                </div>
              </motion.div>
            </div>

            {/* ---- RIGHT: 3D Illustration ---- */}
            <motion.div
              className="relative flex items-center justify-center lg:justify-end"
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 0.9, ease: [0.21, 0.45, 0.15, 1.0] }}
            >
              <DentalIllustration />
            </motion.div>
          </div>
        </SectionContainer>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        aria-hidden="true"
      >
        <span className="text-[10px] font-medium text-muted-foreground/60 uppercase tracking-widest">Scroll</span>
        <motion.div
          className="w-px h-8 bg-gradient-to-b from-primary/40 to-transparent"
          animate={{ scaleY: [0.5, 1, 0.5], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        />
      </motion.div>
    </section>
  );
}

// ---- Inline 3D Dental Clinic Illustration ----
function DentalIllustration() {
  return (
    <div className="relative w-full max-w-[560px] aspect-[4/3] select-none" aria-hidden="true">
      {/* Main glass card - clinic dashboard */}
      <motion.div
        className="absolute inset-4 rounded-3xl glass border border-white/40 dark:border-white/10 shadow-glass-lg overflow-hidden"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        {/* Dashboard header */}
        <div className="absolute top-0 left-0 right-0 h-12 bg-gradient-to-r from-blue-600/90 to-teal-600/90 backdrop-blur-sm flex items-center px-4 gap-3">
          <div className="flex gap-1.5">
            <div className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
            <div className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
            <div className="h-2.5 w-2.5 rounded-full bg-green-400/80" />
          </div>
          <span className="text-white/90 text-xs font-semibold">DentalAI OS — Clinic Dashboard</span>
          <div className="ml-auto flex items-center gap-2">
            <div className="h-1.5 w-1.5 rounded-full bg-green-400 animate-pulse" />
            <span className="text-white/70 text-[10px]">Live</span>
          </div>
        </div>

        {/* Dashboard body */}
        <div className="absolute top-12 inset-x-0 bottom-0 p-4 flex flex-col gap-3">
          {/* Stats row */}
          <div className="grid grid-cols-3 gap-2">
            {[
              { label: "Patients Today", value: "24", color: "text-blue-600 dark:text-blue-400", bg: "bg-blue-50 dark:bg-blue-950/60" },
              { label: "AI Notes Done", value: "18", color: "text-teal-600 dark:text-teal-400", bg: "bg-teal-50 dark:bg-teal-950/60" },
              { label: "Revenue", value: "₹42K", color: "text-violet-600 dark:text-violet-400", bg: "bg-violet-50 dark:bg-violet-950/60" },
            ].map(({ label, value, color, bg }) => (
              <div key={label} className={`rounded-xl p-3 ${bg}`}>
                <p className="text-[9px] font-medium text-muted-foreground mb-1">{label}</p>
                <p className={`text-base font-bold ${color}`}>{value}</p>
              </div>
            ))}
          </div>

          {/* AI Activity feed */}
          <div className="flex-1 rounded-xl bg-muted/30 border border-border/40 p-3 overflow-hidden">
            <p className="text-[9px] font-semibold uppercase tracking-widest text-muted-foreground mb-2">
              AI Activity Feed
            </p>
            <div className="flex flex-col gap-2">
              {[
                { time: "10:28", msg: "Appointment confirmed — Priya S.", color: "bg-blue-500" },
                { time: "10:31", msg: "AI notes generated for root canal", color: "bg-teal-500" },
                { time: "10:44", msg: "Billing processed — ₹3,500", color: "bg-green-500" },
                { time: "11:02", msg: "Follow-up SMS sent to 3 patients", color: "bg-violet-500" },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  className="flex items-center gap-2"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.8 + i * 0.2 }}
                >
                  <div className={`h-1.5 w-1.5 rounded-full shrink-0 ${item.color}`} />
                  <span className="text-[9px] text-muted-foreground font-mono">{item.time}</span>
                  <span className="text-[9px] text-foreground/80 truncate">{item.msg}</span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Progress bars */}
          <div className="rounded-xl bg-muted/30 border border-border/40 p-3">
            <p className="text-[9px] font-semibold uppercase tracking-widest text-muted-foreground mb-2">
              Today&apos;s Capacity
            </p>
            {[
              { label: "Chair 1", pct: 85, color: "bg-blue-500" },
              { label: "Chair 2", pct: 60, color: "bg-teal-500" },
              { label: "Chair 3", pct: 40, color: "bg-violet-500" },
            ].map(({ label, pct, color }) => (
              <div key={label} className="mb-1.5">
                <div className="flex justify-between mb-0.5">
                  <span className="text-[8px] text-muted-foreground">{label}</span>
                  <span className="text-[8px] text-muted-foreground">{pct}%</span>
                </div>
                <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                  <motion.div
                    className={`h-full rounded-full ${color}`}
                    initial={{ width: 0 }}
                    animate={{ width: `${pct}%` }}
                    transition={{ delay: 1, duration: 1, ease: "easeOut" }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Floating tooth icon */}
      <motion.div
        className="absolute -top-6 left-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-primary shadow-glow-primary"
        animate={{ y: [0, -10, 0], rotate: [0, 5, -5, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      >
        <svg viewBox="0 0 24 24" className="h-8 w-8 text-white" fill="currentColor">
          <path d="M12 2C8.5 2 5 4.5 5 8.5c0 2 1 4 1.5 6C7 16.5 7.5 19 7.5 21c0 .6.4 1 1 1s1-.4 1-1c0-1.5.5-3.5 1-5h3c.5 1.5 1 3.5 1 5 0 .6.4 1 1 1s1-.4 1-1c0-2-.5-4.5-1-6.5.5-2 1.5-4 1.5-6C19 4.5 15.5 2 12 2z"/>
        </svg>
      </motion.div>

      {/* Floating cards */}
      {FLOATING_CARDS.map((card) => (
        <FloatingCard key={card.id} card={card} />
      ))}

      {/* Glowing ring behind illustration */}
      <div
        className="absolute inset-0 rounded-3xl pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 70% 30%, rgba(37,99,235,0.08) 0%, transparent 60%)",
        }}
      />

      {/* AI label badge */}
      <motion.div
        className="absolute -bottom-4 left-8 flex items-center gap-2 rounded-xl glass border border-white/30 dark:border-white/10 px-4 py-2.5 shadow-glass"
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      >
        <motion.div
          className="h-2 w-2 rounded-full bg-green-500"
          animate={{ scale: [1, 1.4, 1], opacity: [1, 0.5, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        />
        <span className="text-xs font-semibold text-foreground">AI Engine Active</span>
        <Zap className="h-3.5 w-3.5 text-primary" />
      </motion.div>
    </div>
  );
}

function FloatingCard({ card }: { card: (typeof FLOATING_CARDS)[0] }) {
  const Icon = card.icon;
  return (
    <motion.div
      className={`absolute ${card.top} ${card.right ?? ""} z-20`}
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 0.6 + card.delay, duration: 0.5 }}
    >
      <motion.div
        className="flex items-center gap-2.5 rounded-xl glass border border-white/30 dark:border-white/10 px-3.5 py-2.5 shadow-glass backdrop-blur-md"
        animate={{ y: [0, -6, 0] }}
        transition={{
          duration: 3 + card.delay,
          repeat: Infinity,
          ease: "easeInOut",
          delay: card.delay * 0.5,
        }}
        whileHover={{ scale: 1.05 }}
      >
        <div className={`flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br ${card.color} shrink-0`}>
          <Icon className="h-3.5 w-3.5 text-white" />
        </div>
        <div>
          <p className="text-[9px] font-medium text-muted-foreground leading-none mb-0.5">
            {card.label}
          </p>
          <p className="text-xs font-bold text-foreground leading-none">{card.value}</p>
        </div>
      </motion.div>
    </motion.div>
  );
}
