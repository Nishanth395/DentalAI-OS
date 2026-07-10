"use client";

import * as React from "react";
import Link from "next/link";
import { Zap } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { AnimatedBackground } from "@/components/shared/AnimatedBackground";
import { ThemeSwitch } from "@/components/shared/ThemeSwitch";
import { APP_NAME, SMOOTH_TRANSITION } from "@/lib/constants";

const PROMOS = [
  {
    title: "AI-Powered Dental Decisions",
    desc: "Experience 99.1% diagnostic precision with real-time decision assistance and intraoral scanning integrations."
  },
  {
    title: "Hands-Free SOAP Dictation",
    desc: "Speak naturally while working. Our clinical voice AI generates structured notes, claims, and prescriptions in seconds."
  },
  {
    title: "Unified Clinic Operations",
    desc: "Unify scheduling, billing, patient records, and multi-clinic management into a single modern clinical operating system."
  }
];

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  const [promoIdx, setPromoIdx] = React.useState(0);

  React.useEffect(() => {
    const timer = setInterval(() => {
      setPromoIdx((prev) => (prev + 1) % PROMOS.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const promo = PROMOS[promoIdx];

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-background overflow-x-hidden">
      {/* LEFT: Showcase Branding column (hidden on small/medium viewports) */}
      <div className="hidden lg:flex lg:col-span-5 relative flex-col justify-between p-10 overflow-hidden border-r border-border bg-card">
        {/* Animated Orbs behind */}
        <div className="absolute inset-0 pointer-events-none z-0 opacity-60">
          <AnimatedBackground variant="mesh" />
        </div>

        {/* Branding header */}
        <div className="relative z-10 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-primary shadow-glow-primary">
              <Zap className="h-4 w-4 text-white" />
            </div>
            <span className="text-base font-bold tracking-tight text-foreground">
              Dental<span className="gradient-text">AI</span> OS
            </span>
          </Link>
          <ThemeSwitch />
        </div>

        {/* Dynamic promotional quotes */}
        <div className="relative z-10 flex flex-col gap-4 max-w-sm">
          <AnimatePresence mode="wait">
            <motion.div
              key={promoIdx}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 12 }}
              transition={{ duration: 0.35, ease: "easeInOut" }}
            >
              <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 border border-primary/20 px-3 py-1 text-[10px] font-bold text-primary mb-4">
                PLATFORM CORE
              </span>
              <h2 className="text-2xl font-black text-foreground tracking-tight leading-tight">
                {promo.title}
              </h2>
              <p className="text-xs text-muted-foreground leading-relaxed mt-2">
                {promo.desc}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Stepper dots */}
          <div className="flex gap-1.5 mt-4">
            {PROMOS.map((_, i) => (
              <button
                key={i}
                onClick={() => setPromoIdx(i)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  promoIdx === i ? "w-6 bg-primary" : "w-1.5 bg-muted-foreground/30 hover:bg-muted-foreground/60"
                }`}
                aria-label={`Slide ${i + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Footer info */}
        <div className="relative z-10 text-[10px] text-muted-foreground/60">
          © {new Date().getFullYear()} {APP_NAME}. Enterprise Healthcare Standard. HIPAA & SOC2 Compliant.
        </div>
      </div>

      {/* RIGHT: Main Auth Content container */}
      <div className="lg:col-span-7 flex items-center justify-center p-6 md:p-10 relative">
        {/* Orbs background on mobile only */}
        <div className="absolute inset-0 z-0 pointer-events-none block lg:hidden opacity-30">
          <AnimatedBackground variant="dots" />
        </div>

        <div className="w-full max-w-md relative z-10">
          {children}
        </div>
      </div>
    </div>
  );
}
