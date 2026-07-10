"use client";

import { motion } from "framer-motion";
import { Award, BookOpen, Calendar, CheckCircle2, GraduationCap, Languages, Heart } from "lucide-react";
import { SectionContainer } from "@/components/shared/SectionContainer";
import { SectionReveal } from "@/components/landing/AnimationUtils";
import { Button } from "@/components/ui/button";

export function MeetDoctorSection() {
  const achievements = [
    "Over 14+ years of clinical experience in advanced Orthodontics & Implantology",
    "Pioneer in AI-assisted orthodontic treatment planning in South India",
    "Certified Invisalign Diamond Provider with 500+ successful aligner cases",
    "Published researcher in international journals on digital dentistry advancements"
  ];

  const qualifications = [
    { degree: "MDS - Orthodontics & Dentofacial Orthopedics", school: "Manipal College of Dental Sciences" },
    { degree: "BDS - Bachelor of Dental Surgery", school: "Government Dental College, Bangalore" },
    { degree: "Fellowship in Laser Dentistry", school: "World Clinical Laser Institute (USA)" }
  ];

  return (
    <section className="relative py-24 md:py-32 overflow-hidden" aria-label="Meet the Doctor">
      {/* Background orbs */}
      <div className="absolute inset-0 z-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-1/2 left-0 w-[500px] h-[500px] rounded-full opacity-[0.03] blur-3xl bg-primary" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full opacity-[0.03] blur-3xl bg-secondary" />
      </div>

      <SectionContainer paddingY={false} className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 xl:gap-20 items-center">
          {/* Left: Professional Photograph Placeholder / Creative Illustration */}
          <div className="lg:col-span-5">
            <SectionReveal direction="left">
              <div className="relative aspect-[3/4] max-w-[420px] mx-auto rounded-3xl overflow-hidden glass border border-white/30 dark:border-white/10 shadow-glass-lg group">
                {/* Simulated professional photo background */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent z-10" />
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 via-teal-600/10 to-transparent" />
                
                {/* Doctor illustration/vector element since we don't have a real image */}
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center z-0">
                  <div className="h-32 w-32 rounded-full bg-gradient-primary flex items-center justify-center text-white text-4xl font-bold shadow-glow-primary mb-6">
                    AS
                  </div>
                  <h3 className="text-xl font-bold text-foreground">Dr. Ananya Sharma</h3>
                  <p className="text-sm text-primary font-medium mt-1">Chief Orthodontist & Director</p>
                  <p className="text-xs text-muted-foreground mt-2 max-w-[240px]">
                    Combining orthodontic artistry with clinical AI to create perfect smiles.
                  </p>
                </div>

                {/* Overlaid stats */}
                <div className="absolute bottom-6 left-6 right-6 z-20 flex justify-between gap-4">
                  <div className="rounded-2xl glass-dark border border-white/10 p-3.5 text-center flex-1">
                    <p className="text-2xl font-bold text-white">14+</p>
                    <p className="text-[10px] text-white/70">Years Exp</p>
                  </div>
                  <div className="rounded-2xl glass-dark border border-white/10 p-3.5 text-center flex-1">
                    <p className="text-2xl font-bold text-white">5k+</p>
                    <p className="text-[10px] text-white/70">Smiles Created</p>
                  </div>
                </div>

                {/* Micro-interaction ring */}
                <div className="absolute inset-0 border-2 border-primary/0 rounded-3xl group-hover:border-primary/20 transition-colors duration-300 pointer-events-none" />
              </div>
            </SectionReveal>
          </div>

          {/* Right: Bio & Credentials */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <SectionReveal direction="right">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary/70">
                Clinical Leadership
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-foreground mt-2">
                Meet <span className="gradient-text">Dr. Ananya Sharma</span>
              </h2>
              <p className="text-base text-muted-foreground leading-relaxed mt-4">
                Dr. Ananya believes that every patient deserves a personalized, stress-free path to a healthy smile. With over 14 years of specialized orthodontic practice, she combines world-class clinical expertise with state-of-the-art AI diagnostics to deliver unparalleled precision.
              </p>
            </SectionReveal>

            {/* Specialization & Languages */}
            <SectionReveal delay={0.1}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex gap-3 items-start">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Heart className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-foreground">Specialization</h4>
                    <p className="text-xs text-muted-foreground mt-0.5">Clear Aligners, Invisible Braces, Adult & Pediatric Orthodontics, Smile Design</p>
                  </div>
                </div>
                <div className="flex gap-3 items-start">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-teal-500/10 text-teal-600 dark:text-teal-400">
                    <Languages className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-foreground">Languages spoken</h4>
                    <p className="text-xs text-muted-foreground mt-0.5">English, Hindi, Kannada, Tamil</p>
                  </div>
                </div>
              </div>
            </SectionReveal>

            {/* Qualifications */}
            <SectionReveal delay={0.15}>
              <div className="border-t border-border pt-6">
                <h3 className="text-base font-bold text-foreground mb-4 flex items-center gap-2">
                  <GraduationCap className="h-5 w-5 text-primary" />
                  Education & Qualifications
                </h3>
                <div className="flex flex-col gap-3">
                  {qualifications.map((q, idx) => (
                    <div key={idx} className="flex gap-3 items-start">
                      <div className="h-1.5 w-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                      <div>
                        <p className="text-xs font-semibold text-foreground">{q.degree}</p>
                        <p className="text-[11px] text-muted-foreground">{q.school}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </SectionReveal>

            {/* Key Achievements */}
            <SectionReveal delay={0.2}>
              <div className="border-t border-border pt-6">
                <h3 className="text-base font-bold text-foreground mb-4 flex items-center gap-2">
                  <Award className="h-5 w-5 text-teal-600 dark:text-teal-400" />
                  Achievements & Recognition
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {achievements.map((item, idx) => (
                    <div key={idx} className="flex gap-2.5 items-start text-xs text-muted-foreground">
                      <CheckCircle2 className="h-4 w-4 text-green-500 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </SectionReveal>

            {/* CTA */}
            <SectionReveal delay={0.25} className="pt-4">
              <Button variant="gradient" size="lg" className="w-fit" leftIcon={<Calendar className="h-4.5 w-4.5" />}>
                Book Consultation with Dr. Ananya
              </Button>
            </SectionReveal>
          </div>
        </div>
      </SectionContainer>
    </section>
  );
}
