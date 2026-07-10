import type { Metadata } from "next";
import { SectionContainer } from "@/components/shared/SectionContainer";
import { PageHeader } from "@/components/shared/PageHeader";
import { AnimatedBackground } from "@/components/shared/AnimatedBackground";
import { ServiceCard } from "@/components/cards/ServiceCard";
import { DENTAL_SERVICES } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Services",
  description: "Explore our comprehensive range of dental services — from preventive care to cosmetic and restorative treatments.",
};

export default function ServicesPage() {
  return (
    <AnimatedBackground variant="mesh" className="min-h-screen">
      <SectionContainer>
        <PageHeader
          title="Our Dental Services"
          subtitle="World-class dental care powered by cutting-edge technology and compassionate professionals."
          breadcrumbs={[{ label: "Services" }]}
        />
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {DENTAL_SERVICES.map((service, i) => (
            <ServiceCard key={service.id} service={service} animated delay={i * 0.06} />
          ))}
        </div>
      </SectionContainer>
    </AnimatedBackground>
  );
}
