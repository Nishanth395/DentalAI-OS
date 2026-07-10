import type { Metadata } from "next";
import { SectionContainer } from "@/components/shared/SectionContainer";
import { PageHeader } from "@/components/shared/PageHeader";
import { AnimatedBackground } from "@/components/shared/AnimatedBackground";
import { GlassCard } from "@/components/cards/GlassCard";
import { Mail, Phone, MapPin, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with DentalAI OS. We're here to help you transform your dental clinic.",
};

const CONTACT_INFO = [
  { icon: Mail, label: "Email", value: "hello@dentalai-os.com", href: "mailto:hello@dentalai-os.com" },
  { icon: Phone, label: "Phone", value: "+91 800 123 4567", href: "tel:+918001234567" },
  { icon: MapPin, label: "Office", value: "Bengaluru, Karnataka, India", href: null },
  { icon: Clock, label: "Hours", value: "Mon–Fri, 9AM–6PM IST", href: null },
];

export default function ContactPage() {
  return (
    <AnimatedBackground variant="dots" className="min-h-screen">
      <SectionContainer>
        <PageHeader
          title="Get in touch"
          subtitle="Have questions? We'd love to hear from you. Send us a message or reach out directly."
          breadcrumbs={[{ label: "Contact" }]}
        />

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Contact info */}
          <div className="flex flex-col gap-4">
            {CONTACT_INFO.map(({ icon: Icon, label, value, href }) => (
              <GlassCard key={label} className="flex items-center gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-0.5">{label}</p>
                  {href ? (
                    <a href={href} className="text-sm font-medium text-foreground hover:text-primary transition-colors">
                      {value}
                    </a>
                  ) : (
                    <p className="text-sm font-medium text-foreground">{value}</p>
                  )}
                </div>
              </GlassCard>
            ))}
          </div>

          {/* Contact form placeholder */}
          <GlassCard padding="lg">
            <h2 className="text-lg font-semibold text-foreground mb-6">Send a message</h2>
            <div className="flex flex-col gap-8 items-center justify-center py-12 text-center text-muted-foreground">
              <Mail className="h-12 w-12 opacity-20" aria-hidden="true" />
              <p className="text-sm">Contact form coming soon.</p>
            </div>
          </GlassCard>
        </div>
      </SectionContainer>
    </AnimatedBackground>
  );
}
