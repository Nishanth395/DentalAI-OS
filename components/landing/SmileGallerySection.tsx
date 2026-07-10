"use client";

import { motion } from "framer-motion";
import { Sparkles, ZoomIn } from "lucide-react";
import { SectionContainer } from "@/components/shared/SectionContainer";
import { SectionReveal, StaggerContainer, staggerItem } from "@/components/landing/AnimationUtils";

const GALLERY_ITEMS = [
  {
    id: 1,
    title: "Veneers Smile Restoration",
    type: "Cosmetic Makeover",
    cases: "10 veneers top arch",
    span: "col-span-1 md:col-span-2 row-span-1",
    bg: "from-blue-600/20 via-blue-500/10 to-teal-500/5",
  },
  {
    id: 2,
    title: "Advanced Orthodontics",
    type: "Clear Aligners",
    cases: "14 months active tracking",
    span: "col-span-1 row-span-1",
    bg: "from-violet-600/20 via-violet-500/10 to-purple-500/5",
  },
  {
    id: 3,
    title: "Teeth Brightening",
    type: "Deep Laser Whitening",
    cases: "Zoom in-office treatment",
    span: "col-span-1 row-span-1",
    bg: "from-cyan-600/20 via-cyan-500/10 to-teal-500/5",
  },
  {
    id: 4,
    title: "Full Arch Rehabilitation",
    type: "AI Implant Placement",
    cases: "All-on-4 implants procedure",
    span: "col-span-1 md:col-span-2 row-span-1",
    bg: "from-teal-600/20 via-teal-500/10 to-emerald-500/5",
  },
  {
    id: 5,
    title: "Complex Bite Correction",
    type: "Adult Orthodontics",
    cases: "Invisalign treatment course",
    span: "col-span-1 row-span-1",
    bg: "from-rose-600/20 via-rose-500/10 to-pink-500/5",
  },
  {
    id: 6,
    title: "Gingival Recontouring",
    type: "Laser Gum Treatment",
    cases: "Minimal invasive surgery",
    span: "col-span-1 row-span-1",
    bg: "from-emerald-600/20 via-emerald-500/10 to-teal-500/5",
  },
];

export function SmileGallerySection() {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden" aria-label="Smile Gallery">
      <div className="absolute inset-0 z-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-1/2 left-0 w-[500px] h-[500px] rounded-full opacity-[0.02] bg-gradient-primary" />
      </div>

      <SectionContainer paddingY={false} className="relative z-10">
        <SectionReveal className="text-center mb-16">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary/70 mb-3">
            Smile Gallery
          </p>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground">
            Smiles built with <span className="gradient-text">digital precision</span>
          </h2>
          <p className="mt-4 text-muted-foreground text-lg max-w-2xl mx-auto">
            Browse real patient outcomes and case simulations created directly through our AI-assisted smile design studio.
          </p>
        </SectionReveal>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[220px]">
          {GALLERY_ITEMS.map((item) => (
            <motion.div
              key={item.id}
              variants={staggerItem}
              whileHover={{ y: -6, scale: 1.01 }}
              className={`relative rounded-3xl overflow-hidden glass border border-border flex flex-col justify-end p-6 cursor-pointer group ${item.span}`}
            >
              {/* Background gradient art simulating cases */}
              <div className={`absolute inset-0 bg-gradient-to-br ${item.bg} z-0 transition-transform duration-500 group-hover:scale-105`} />
              
              {/* Decorative radial lens flare */}
              <div className="absolute top-6 right-6 h-12 w-12 rounded-full bg-white/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

              {/* Foreground content card */}
              <div className="relative z-10">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-black/40 backdrop-blur-md px-2.5 py-1 text-[10px] font-bold text-white mb-3">
                  <Sparkles className="h-3 w-3 text-amber-400" />
                  {item.type}
                </span>

                <h3 className="text-base font-bold text-foreground leading-tight group-hover:text-primary transition-colors duration-200">
                  {item.title}
                </h3>
                <p className="text-xs text-muted-foreground mt-1">
                  {item.cases}
                </p>
              </div>

              {/* Hover overlay action */}
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-20">
                <div className="h-10 w-10 rounded-full bg-white text-primary flex items-center justify-center shadow-md scale-90 group-hover:scale-100 transition-transform duration-300">
                  <ZoomIn className="h-5 w-5" />
                </div>
              </div>
            </motion.div>
          ))}
        </StaggerContainer>
      </SectionContainer>
    </section>
  );
}
