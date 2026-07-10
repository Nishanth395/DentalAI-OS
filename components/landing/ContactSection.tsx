"use client";

import { Mail, Phone, MapPin, Clock, Send, AlertTriangle } from "lucide-react";
import { SectionContainer } from "@/components/shared/SectionContainer";
import { SectionReveal } from "@/components/landing/AnimationUtils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const CONTACT_CHANNELS = [
  {
    icon: Phone,
    label: "Phone Contact",
    value: "+91 800 123 4567",
    href: "tel:+918001234567",
    color: "text-blue-500 bg-blue-500/10",
  },
  {
    icon: Mail,
    label: "Email Support",
    value: "hello@dentalai-os.com",
    href: "mailto:hello@dentalai-os.com",
    color: "text-teal-500 bg-teal-500/10",
  },
  {
    icon: AlertTriangle,
    label: "24/7 Emergency Line",
    value: "+91 800 123 9999",
    href: "tel:+918001239999",
    color: "text-rose-500 bg-rose-500/10",
  },
  {
    icon: MapPin,
    label: "Clinic Address",
    value: "102, 100 Feet Rd, Indiranagar, Bengaluru, India",
    href: null,
    color: "text-violet-500 bg-violet-500/10",
  }
];

const CLINIC_HOURS = [
  { days: "Monday - Friday", hours: "9:00 AM - 8:00 PM" },
  { days: "Saturday", hours: "9:00 AM - 6:00 PM" },
  { days: "Sunday", hours: "10:00 AM - 4:00 PM" }
];

export function ContactSection() {
  return (
    <section id="contact" className="relative py-24 md:py-32 overflow-hidden bg-card" aria-label="Contact Us">
      <div className="absolute inset-0 z-0 pointer-events-none" aria-hidden="true">
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full opacity-[0.03] bg-gradient-primary" />
        <div className="absolute top-0 left-0 w-[400px] h-[400px] rounded-full opacity-[0.03] bg-secondary" />
      </div>

      <SectionContainer paddingY={false} className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 xl:gap-20">
          
          {/* Left: Contact Info & Map placeholder */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <SectionReveal direction="left">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary/70">
                Get in touch
              </span>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground mt-2 leading-tight">
                Connect with our <span className="gradient-text">care team</span>
              </h2>
              <p className="text-base text-muted-foreground mt-4">
                Have questions about diagnostics, scheduling, or payment options? Contact us or drop by our Indiranagar clinic.
              </p>
            </SectionReveal>

            {/* Channels */}
            <SectionReveal delay={0.1} className="flex flex-col gap-3">
              {CONTACT_CHANNELS.map((ch, idx) => {
                const Icon = ch.icon;
                return (
                  <div key={idx} className="flex items-center gap-4 rounded-xl border border-border bg-card p-4">
                    <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${ch.color}`}>
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground/60 leading-none mb-1">
                        {ch.label}
                      </p>
                      {ch.href ? (
                        <a href={ch.href} className="text-sm font-semibold text-foreground hover:text-primary transition-colors block truncate">
                          {ch.value}
                        </a>
                      ) : (
                        <p className="text-sm font-semibold text-foreground truncate">{ch.value}</p>
                      )}
                    </div>
                  </div>
                );
              })}
            </SectionReveal>

            {/* Map & Hours */}
            <SectionReveal delay={0.15} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Hours */}
              <div className="rounded-xl border border-border bg-muted/20 p-4 flex flex-col justify-between">
                <div>
                  <h4 className="text-xs font-bold text-foreground mb-3 flex items-center gap-1.5">
                    <Clock className="h-4 w-4 text-teal-500" /> Opening Hours
                  </h4>
                  <div className="flex flex-col gap-2">
                    {CLINIC_HOURS.map((h, i) => (
                      <div key={i} className="text-[11px] leading-tight">
                        <p className="font-semibold text-foreground">{h.days}</p>
                        <p className="text-muted-foreground mt-0.5">{h.hours}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Map Mock/Placeholder */}
              <div className="rounded-xl border border-border bg-muted/20 p-4 flex flex-col justify-between relative overflow-hidden group min-h-[140px]">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-teal-500/10 z-0 transition-transform duration-300 group-hover:scale-105" />
                <div className="relative z-10 flex flex-col justify-between h-full">
                  <div>
                    <h4 className="text-xs font-bold text-foreground mb-1">Indiranagar, Bangalore</h4>
                    <p className="text-[10px] text-muted-foreground leading-normal">Near Metro Station, Exit 2</p>
                  </div>
                  <Button variant="outline" size="xs" className="w-fit bg-card">
                    Get Directions
                  </Button>
                </div>
              </div>
            </SectionReveal>
          </div>

          {/* Right: Premium contact form */}
          <div className="lg:col-span-7">
            <SectionReveal direction="right">
              <div className="rounded-3xl glass border border-white/30 dark:border-white/10 shadow-glass-lg p-6 md:p-8">
                <h3 className="text-xl font-bold text-foreground mb-2">Send a quick message</h3>
                <p className="text-xs text-muted-foreground mb-6">Our care coordinator responds within 15 minutes during opening hours.</p>

                <form className="flex flex-col gap-4" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Input
                      label="Your Name"
                      placeholder="Rahul Mehta"
                      required
                    />
                    <Input
                      type="tel"
                      label="Phone Number"
                      placeholder="+91 98765 43210"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Input
                      type="email"
                      label="Email Address"
                      placeholder="rahul@mehta.com"
                    />
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-medium text-foreground">Preferred Treatment</label>
                      <select className="flex h-10 w-full rounded-xl border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50">
                        <option>Consultation & Scan</option>
                        <option>Clear Aligners</option>
                        <option>Dental Implants</option>
                        <option>Teeth Whitening</option>
                        <option>Other Treatment</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-medium text-foreground">Your Message</label>
                    <textarea
                      placeholder="Tell us about your dental concern or scheduling request..."
                      className="min-h-[100px] flex w-full rounded-xl border border-input bg-background px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring focus-visible:ring-offset-0 disabled:cursor-not-allowed disabled:opacity-50"
                    />
                  </div>

                  <Button variant="gradient" size="lg" className="w-full mt-2" rightIcon={<Send className="h-4 w-4" />}>
                    Send Message
                  </Button>
                </form>
              </div>
            </SectionReveal>
          </div>
        </div>
      </SectionContainer>
    </section>
  );
}
