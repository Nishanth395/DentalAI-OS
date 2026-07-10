"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, HelpCircle } from "lucide-react";
import { SectionContainer } from "@/components/shared/SectionContainer";
import { SectionReveal } from "@/components/landing/AnimationUtils";

const FAQS = [
  {
    question: "How does the AI consultation support my dentist?",
    answer: "Our clinical AI models act as a real-time copilot for your dentist. It analyzes intraoral scans and OPG X-rays, flagging micro-cavities, bone loss levels, and structural anomalies with 99.1% accuracy. Your dentist always makes the final diagnostic approval."
  },
  {
    question: "Is my medical data and personal information secure?",
    answer: "Absolutely. DentalAI OS complies fully with HIPAA guidelines and local data protection regulations. All records are stored with zero-knowledge, AES-256 end-to-end encryption. No unauthorized person can access your files."
  },
  {
    question: "Can I review my treatment plan before committing?",
    answer: "Yes. Our AI engine generates a 3D simulation of your current teeth alongside a step-by-step projection of the final outcome. This simulation, along with fixed, transparent treatment pricing, is sent directly to your WhatsApp and email for review."
  },
  {
    question: "What should I do in case of a dental emergency?",
    answer: "We offer 24/7 emergency support. You can call our emergency line or use our WhatsApp bot to complete a quick AI triage. The system immediately assesses severity and schedules a priority same-day slot with our on-call doctor."
  },
  {
    question: "Are there flexible payment options or EMI schemes?",
    answer: "Yes, we support card payments, UPI, and instant digital billing links. For treatments over ₹5,000, we offer interest-free card EMI plans (up to 12 months) and partner healthcare financing options directly through our portal."
  }
];

function FAQItem({ question, answer, isOpen, onToggle }: { question: string; answer: string; isOpen: boolean; onToggle: () => void }) {
  return (
    <div className="border border-border bg-card rounded-2xl overflow-hidden transition-colors duration-200">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-4 p-5 text-left font-semibold text-foreground hover:bg-muted/40 transition-colors focus:outline-none"
        aria-expanded={isOpen}
      >
        <span className="text-sm md:text-base leading-snug">{question}</span>
        <ChevronDown className={`h-4.5 w-4.5 shrink-0 text-muted-foreground transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: "auto" }}
            exit={{ height: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
          >
            <div className="p-5 pt-0 border-t border-border/40 text-xs md:text-sm text-muted-foreground leading-relaxed">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function FAQSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="relative py-24 md:py-32 overflow-hidden bg-card/20" aria-label="Frequently Asked Questions">
      <div className="absolute inset-0 z-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-1/2 right-0 w-[500px] h-[500px] rounded-full opacity-[0.02] bg-gradient-primary" />
      </div>

      <SectionContainer paddingY={false} className="relative z-10 max-w-4xl">
        <SectionReveal className="text-center mb-16">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary/70 mb-3">
            Got Questions?
          </p>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground">
            Frequently Asked <span className="gradient-text">Questions</span>
          </h2>
          <p className="mt-4 text-muted-foreground text-lg max-w-xl mx-auto">
            Everything you need to know about our clinical technology, payments, and appointments.
          </p>
        </SectionReveal>

        <div className="flex flex-col gap-3">
          {FAQS.map((faq, idx) => (
            <FAQItem
              key={faq.question}
              question={faq.question}
              answer={faq.answer}
              isOpen={openIdx === idx}
              onToggle={() => setOpenIdx(openIdx === idx ? null : idx)}
            />
          ))}
        </div>
      </SectionContainer>
    </section>
  );
}
