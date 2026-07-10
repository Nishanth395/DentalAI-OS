"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote, Check } from "lucide-react";
import { SectionContainer } from "@/components/shared/SectionContainer";
import { SectionReveal } from "@/components/landing/AnimationUtils";
import { Button } from "@/components/ui/button";

const REVIEWS = [
  {
    id: "r1",
    name: "Rahul Deshmukh",
    treatment: "Clear Aligners",
    rating: 5,
    quote: "DentalAI OS changed how I view dental visits. The clear aligner simulation was spot-on, and the entire process was transparent. No hidden charges, just fantastic technology and a beautiful smile.",
    period: "12 Month Treatment Plan",
    improvement: "Aesthetic Corrected"
  },
  {
    id: "r2",
    name: "Sneha Nair",
    treatment: "Smile Makeover",
    rating: 5,
    quote: "I was extremely nervous about getting dental veneers, but Dr. Ananya Sharma walked me through the AI simulation. Seeing my future smile on screen gave me the confidence to proceed. Outstanding results!",
    period: "2 Visit Appointment Cycle",
    improvement: "Teeth Veneers Installed"
  },
  {
    id: "r3",
    name: "Dr. Vikram Sethi (Patient)",
    treatment: "Dental Implants",
    rating: 5,
    quote: "As a medical practitioner myself, I appreciate precision. The AI-guided implant placement was extremely precise, recovery was much faster than traditional methods, and the clinic was spotless.",
    period: "2-Stage Dental Implants",
    improvement: "Full Crown Restored"
  }
];

export function TestimonialsSection() {
  const [index, setIndex] = useState(0);

  const next = () => setIndex((prev) => (prev + 1) % REVIEWS.length);
  const prev = () => setIndex((prev) => (prev - 1 + REVIEWS.length) % REVIEWS.length);

  const active = REVIEWS[index];

  return (
    <section className="relative py-24 md:py-32 bg-card overflow-hidden" aria-label="Testimonials">
      <div className="absolute inset-0 z-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full opacity-[0.02] bg-gradient-primary" />
      </div>

      <SectionContainer paddingY={false} className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: Overall ratings + Before/After simulation */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <SectionReveal direction="left">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary/70">
                Patient Stories
              </span>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground mt-2 leading-tight">
                Smiles that tell a <span className="gradient-text">thousand stories</span>
              </h2>
              <p className="text-base text-muted-foreground leading-relaxed mt-4">
                Real patient feedback from our clinic. We track every treatment milestone using digital benchmarks to guarantee satisfactory results.
              </p>
            </SectionReveal>

            {/* Ratings overview */}
            <SectionReveal delay={0.1} className="flex gap-6 items-center border-t border-border pt-6">
              <div>
                <p className="text-4xl font-extrabold text-foreground">4.9</p>
                <div className="flex gap-1 mt-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4.5 w-4.5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-xs text-muted-foreground mt-1">Google Rating (2,400+ reviews)</p>
              </div>
              <div className="h-12 w-px bg-border" />
              <div>
                <p className="text-4xl font-extrabold text-foreground">98%</p>
                <p className="text-xs text-green-500 font-semibold mt-1">Satisfaction Rate</p>
                <p className="text-[11px] text-muted-foreground mt-0.5">Verified clinical audits</p>
              </div>
            </SectionReveal>

            {/* Interactive Before/After Visual Block */}
            <SectionReveal delay={0.15}>
              <div className="rounded-2xl glass border border-border p-4">
                <p className="text-xs font-semibold text-foreground mb-3">Smile Design Simulation</p>
                <div className="grid grid-cols-2 gap-3">
                  <div className="relative aspect-square rounded-xl overflow-hidden bg-muted border border-border flex items-center justify-center">
                    <span className="text-[10px] text-muted-foreground/60 font-semibold uppercase tracking-wider">Before</span>
                    <span className="absolute bottom-2 left-2 text-[9px] bg-black/60 text-white rounded px-1.5 py-0.5">Stained/Misaligned</span>
                  </div>
                  <div className="relative aspect-square rounded-xl overflow-hidden bg-gradient-to-br from-blue-500/10 to-teal-500/10 border border-primary/20 flex items-center justify-center">
                    <span className="text-[10px] text-primary font-bold uppercase tracking-wider">After AI Design</span>
                    <span className="absolute bottom-2 left-2 text-[9px] bg-gradient-primary text-white rounded px-1.5 py-0.5">Brightened & Aligned</span>
                  </div>
                </div>
              </div>
            </SectionReveal>
          </div>

          {/* Right: Carousel Cards */}
          <div className="lg:col-span-7">
            <SectionReveal direction="right">
              <div className="relative rounded-3xl glass border border-white/30 dark:border-white/10 shadow-glass-lg p-8 md:p-10 min-h-[380px] flex flex-col justify-between">
                {/* Quotation mark decoration */}
                <Quote className="absolute top-8 right-8 h-16 w-16 text-primary/5 pointer-events-none" />

                <div className="flex-1">
                  <div className="flex gap-0.5 mb-6">
                    {Array.from({ length: active.rating }).map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={active.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.25 }}
                    >
                      <p className="text-lg md:text-xl font-medium text-foreground leading-relaxed italic">
                        &ldquo;{active.quote}&rdquo;
                      </p>
                      
                      <div className="mt-8">
                        <p className="text-base font-bold text-foreground">{active.name}</p>
                        <p className="text-xs text-primary font-semibold mt-0.5">{active.treatment}</p>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div className="mt-8 pt-6 border-t border-border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  {/* Milestones list */}
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Check className="h-3.5 w-3.5 text-green-500" /> {active.period}
                    </span>
                    <span className="flex items-center gap-1">
                      <Check className="h-3.5 w-3.5 text-green-500" /> {active.improvement}
                    </span>
                  </div>

                  {/* Nav Controls */}
                  <div className="flex gap-2">
                    <Button variant="outline" size="icon-sm" onClick={prev} aria-label="Previous testimonial">
                      <ChevronLeft className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="icon-sm" onClick={next} aria-label="Next testimonial">
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </SectionReveal>
          </div>
        </div>
      </SectionContainer>
    </section>
  );
}
