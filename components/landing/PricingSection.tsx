"use client";

import { motion } from "framer-motion";
import { Check, Info, Sparkles, HelpCircle } from "lucide-react";
import { SectionContainer } from "@/components/shared/SectionContainer";
import { SectionReveal, StaggerContainer, staggerItem } from "@/components/landing/AnimationUtils";
import { Button } from "@/components/ui/button";

const PRICING_PACKAGES = [
  {
    name: "Consultation & Scan",
    price: "₹999",
    description: "Complete AI diagnostics & doctor consultation.",
    features: [
      "AI intraoral 3D scan & simulation",
      "Full digital panoramic X-ray (OPG)",
      "Comprehensive doctor consultation",
      "Custom AI-generated treatment plan",
      "Direct WhatsApp report summary"
    ],
    badge: "Most Popular",
    color: "from-blue-500 to-blue-600",
    lightBg: "bg-blue-500/10 text-blue-500",
  },
  {
    name: "Deep Cleaning & Care",
    price: "₹1,999",
    description: "Ultrasonic scaling and polishing package.",
    features: [
      "Ultrasonic calculus removal (scaling)",
      "Polishing & tooth stain removal",
      "Fluoride varnish treatment",
      "Personalized oral hygiene report",
      "1x free follow-up consultation"
    ],
    badge: "Essential Care",
    color: "from-teal-500 to-teal-600",
    lightBg: "bg-teal-500/10 text-teal-500",
  },
  {
    name: "Advanced Root Canal",
    price: "₹4,999",
    description: "Pain-free micro-endodontic treatment.",
    features: [
      "Single-visit rotary root canal therapy",
      "Clinical digital microscope guidance",
      "Laser operatory disinfection",
      "Local pain-free digital anesthesia",
      "Custom fiber post & core build-up"
    ],
    badge: "Specialist",
    color: "from-violet-500 to-violet-600",
    lightBg: "bg-violet-500/10 text-violet-500",
  },
  {
    name: "Precision Implants",
    price: "₹24,999",
    description: "Titanium implant with custom crown.",
    features: [
      "CE-certified titanium dental implant",
      "AI-guided precise surgery template",
      "High-grade zirconium custom crown",
      "Full lifetime implant warranty card",
      "Comprehensive post-op care program"
    ],
    badge: "Restorative Premium",
    color: "from-indigo-500 to-indigo-600",
    lightBg: "bg-indigo-500/10 text-indigo-500",
  },
  {
    name: "AI Smile Design Veneer",
    price: "₹8,499",
    description: "Premium ultra-thin composite or ceramic veneer.",
    features: [
      "AI cosmetic smile analysis mapping",
      "Custom mock-up smile trial scan",
      "Minimal prep high-translucent veneer",
      "Handcrafted shade-matching tech",
      "6-year structural veneer warranty"
    ],
    badge: "Cosmetic Artistry",
    color: "from-rose-500 to-rose-600",
    lightBg: "bg-rose-500/10 text-rose-500",
  }
];

export function PricingSection() {
  return (
    <section className="relative py-24 md:py-32 bg-card/30 overflow-hidden" aria-label="Transparent Pricing">
      <div className="absolute inset-0 z-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-0 left-0 w-[600px] h-[600px] rounded-full opacity-[0.02] bg-gradient-primary" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full opacity-[0.02] bg-secondary" />
      </div>

      <SectionContainer paddingY={false} className="relative z-10">
        <SectionReveal className="text-center mb-16">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary/70 mb-3">
            Pricing Plans
          </p>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground">
            Simple, <span className="gradient-text">transparent pricing</span>
          </h2>
          <p className="mt-4 text-muted-foreground text-lg max-w-2xl mx-auto">
            No hidden charges, no unexpected additions. Every treatment package includes complete diagnostic scans and standard post-op consultations.
          </p>
        </SectionReveal>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
          {PRICING_PACKAGES.map((pkg, idx) => (
            <motion.div
              key={pkg.name}
              variants={staggerItem}
              whileHover={{ y: -8, scale: 1.01 }}
              transition={{ duration: 0.3 }}
              className="group relative flex flex-col rounded-2xl border border-border bg-card p-6 shadow-card hover:shadow-glass-md hover:border-primary/20 transition-all duration-300"
            >
              {/* Top info */}
              <div className="mb-6">
                <span className={`inline-flex items-center gap-1 text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-muted text-muted-foreground mb-3`}>
                  {pkg.badge}
                </span>
                <h3 className="text-base font-bold text-foreground leading-tight">{pkg.name}</h3>
                <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed min-h-[32px]">{pkg.description}</p>
              </div>

              {/* Price */}
              <div className="mb-6 flex items-baseline gap-1.5">
                <span className="text-3xl font-black text-foreground tracking-tight">{pkg.price}</span>
                <span className="text-[10px] text-muted-foreground font-semibold">fixed package</span>
              </div>

              <div className="border-t border-border/80 my-4" />

              {/* Features */}
              <ul className="flex flex-col gap-2.5 mb-8 flex-grow">
                {pkg.features.map((feat) => (
                  <li key={feat} className="flex gap-2 items-start text-xs text-muted-foreground">
                    <Check className="h-4 w-4 text-green-500 shrink-0 mt-0.5" />
                    <span className="leading-tight">{feat}</span>
                  </li>
                ))}
              </ul>

              {/* Action */}
              <Button
                variant={idx === 0 ? "gradient" : "outline"}
                size="sm"
                className="w-full"
              >
                Book Package
              </Button>
            </motion.div>
          ))}
        </StaggerContainer>

        {/* Pricing Notice */}
        <SectionReveal delay={0.2} className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-2 text-xs text-muted-foreground bg-muted/40 rounded-xl px-4 py-3 border border-border max-w-2xl mx-auto">
          <Info className="h-4 w-4 text-primary shrink-0" />
          <span>Need custom treatment packages? Our doctor AI generates tailored plans matching specific patient dental criteria during diagnostic consultation.</span>
        </SectionReveal>
      </SectionContainer>
    </section>
  );
}
