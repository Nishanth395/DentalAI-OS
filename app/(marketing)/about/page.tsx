import type { Metadata } from "next";
import { SectionContainer } from "@/components/shared/SectionContainer";
import { PageHeader } from "@/components/shared/PageHeader";
import { AnimatedBackground } from "@/components/shared/AnimatedBackground";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about DentalAI OS — our mission, team, and the technology powering the future of dental care.",
};

export default function AboutPage() {
  return (
    <AnimatedBackground variant="dots" className="min-h-screen">
      <SectionContainer>
        <PageHeader
          title="About DentalAI OS"
          subtitle="We're building the operating system that powers the world's best dental clinics."
          breadcrumbs={[{ label: "About" }]}
        />
        <div className="mt-8 rounded-2xl border border-dashed border-border bg-muted/20 flex items-center justify-center p-24">
          <p className="text-muted-foreground text-center">
            About page content coming soon.
          </p>
        </div>
      </SectionContainer>
    </AnimatedBackground>
  );
}
