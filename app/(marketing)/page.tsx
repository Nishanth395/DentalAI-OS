"use client";

import { HeroSection } from "@/components/landing/HeroSection";
import { StatisticsSection } from "@/components/landing/StatisticsSection";
import { AIWorkflowSection } from "@/components/landing/AIWorkflowSection";
import { AIFeaturesSection } from "@/components/landing/AIFeaturesSection";
import { TreatmentsSection } from "@/components/landing/TreatmentsSection";
import { WhyChooseSection } from "@/components/landing/WhyChooseSection";
import { MeetDoctorSection } from "@/components/landing/MeetDoctorSection";
import { TechnologySection } from "@/components/landing/TechnologySection";
import { PatientJourneySection } from "@/components/landing/PatientJourneySection";
import { TestimonialsSection } from "@/components/landing/TestimonialsSection";
import { SmileGallerySection } from "@/components/landing/SmileGallerySection";
import { PricingSection } from "@/components/landing/PricingSection";
import { FAQSection } from "@/components/landing/FAQSection";
import { ContactSection } from "@/components/landing/ContactSection";

export default function HomePage() {
  return (
    <div className="flex flex-col w-full overflow-hidden bg-background">
      {/* SECTION 2: Hero */}
      <HeroSection />

      {/* SECTION 3: Statistics */}
      <StatisticsSection />

      {/* SECTION 4: AI Workflow */}
      <AIWorkflowSection />

      {/* SECTION 5: AI Features */}
      <AIFeaturesSection />

      {/* SECTION 6: Treatments */}
      <TreatmentsSection />

      {/* SECTION 7: Why Choose Us */}
      <WhyChooseSection />

      {/* SECTION 8: Meet the Doctor */}
      <MeetDoctorSection />

      {/* SECTION 9: Technology */}
      <TechnologySection />

      {/* SECTION 10: Patient Journey */}
      <PatientJourneySection />

      {/* SECTION 11: Testimonials */}
      <TestimonialsSection />

      {/* SECTION 12: Smile Gallery */}
      <SmileGallerySection />

      {/* SECTION 13: Pricing */}
      <PricingSection />

      {/* SECTION 14: FAQ */}
      <FAQSection />

      {/* SECTION 15: Contact */}
      <ContactSection />
    </div>
  );
}
