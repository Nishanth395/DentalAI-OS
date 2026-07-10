"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { motion, AnimatePresence } from "framer-motion";
import {
  User, Check, Bell, UserCheck, ShieldCheck,
  CheckCircle, ArrowRight, ArrowLeft, Heart, ShieldAlert
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { GlassCard } from "@/components/cards/GlassCard";
import { useToast } from "@/components/ui/use-toast";
import { getInitials } from "@/lib/utils";

const AVATAR_PRESETS = [
  "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=256&auto=format&fit=crop", // Female Doctor
  "https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=256&auto=format&fit=crop", // Male Doctor
  "https://images.unsplash.com/photo-1594824813573-246434de83fb?q=80&w=256&auto=format&fit=crop", // Female Practitioner
  "https://images.unsplash.com/photo-1537368910025-700350fe46c7?q=80&w=256&auto=format&fit=crop", // Male Practitioner
];

export default function OnboardingPage() {
  const { user, onboard } = useAuth();
  const router = useRouter();
  const { toast } = useToast();
  const [step, setStep] = React.useState(1);
  const [avatar, setAvatar] = React.useState<string | null>(null);
  const [loading, setLoading] = React.useState(false);

  // Forms for different steps
  const { register, handleSubmit, watch, formState: { errors } } = useForm({
    defaultValues: {
      emergencyContactName: "",
      emergencyContactPhone: "",
      allergies: "",
      medicalHistory: "",
      consultationFee: "1500",
      workstationId: "WS-A1",
      orgName: "Dr. Sharma's AI Dental Hub",
      notifyWhatsApp: true,
      notifySms: true,
      notifyEmail: true,
    }
  });

  const nextStep = () => setStep((prev) => prev + 1);
  const prevStep = () => setStep((prev) => prev - 1);

  const onSubmit = async (values: any) => {
    setLoading(true);
    try {
      const updatedUser = await onboard({
        ...values,
        avatar,
      });

      toast({
        title: "Onboarding Complete",
        description: "Your profile has been fully set up! Welcome to your dashboard.",
      });

      // Role-based routing
      if (updatedUser.role === "Patient") router.push("/dashboard/patient");
      else if (updatedUser.role === "Doctor") router.push("/dashboard/doctor");
      else if (updatedUser.role === "Receptionist") router.push("/dashboard/reception");
      else if (updatedUser.role === "Admin") router.push("/dashboard/admin");
    } catch (err: any) {
      toast({
        variant: "error",
        title: "Onboarding Failed",
        description: err.message || "Failed to complete onboarding profile.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <GlassCard padding="lg" animated className="border border-border/80 min-h-[520px] flex flex-col justify-between">
      {/* Steps indicator */}
      <div className="flex items-center justify-between mb-8 z-10" aria-label="Onboarding steps tracker">
        {[
          { num: 1, label: "Avatar", icon: User },
          { num: 2, label: "Preferences", icon: Heart },
          { num: 3, label: "Alerts", icon: Bell },
        ].map((item, idx) => {
          const Icon = item.icon;
          const isActive = step === item.num;
          const isDone = step > item.num;

          return (
            <React.Fragment key={item.num}>
              <div className="flex flex-col items-center gap-1.5 flex-1">
                <div
                  className={`flex h-9 w-9 items-center justify-center rounded-xl transition-all duration-300 ${
                    isDone
                      ? "bg-green-500 text-white"
                      : isActive
                      ? "bg-primary text-white shadow-glow-primary scale-105"
                      : "bg-muted text-muted-foreground border border-border"
                  }`}
                >
                  {isDone ? <Check className="h-4.5 w-4.5" /> : <Icon className="h-4.5 w-4.5" />}
                </div>
                <span className={`text-[10px] font-bold uppercase tracking-wider ${isActive ? "text-primary" : "text-muted-foreground/60"}`}>
                  {item.label}
                </span>
              </div>
              {idx < 2 && (
                <div className={`h-[1px] flex-grow mx-2 border-t ${step > item.num ? "border-green-500" : "border-border"}`} />
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Dynamic forms */}
      <form onSubmit={handleSubmit(onSubmit)} className="flex-1 flex flex-col justify-between">
        <AnimatePresence mode="wait">
          {step === 1 && (
            /* STEP 1: Avatar Setup */
            <motion.div
              key="step-avatar"
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 12 }}
              className="space-y-6"
            >
              <div className="text-center">
                <h2 className="text-lg font-bold text-foreground">Choose profile image</h2>
                <p className="text-xs text-muted-foreground mt-1">Select a preset avatar or use your default initials</p>
              </div>

              {/* Main Preview */}
              <div className="flex justify-center">
                <div className="relative h-24 w-24 rounded-3xl overflow-hidden bg-gradient-primary border-4 border-background shadow-glass-md flex items-center justify-center text-3xl font-bold text-white">
                  {avatar ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={avatar} alt="Avatar Preview" className="h-full w-full object-cover" />
                  ) : (
                    getInitials(user?.name || "New User")
                  )}
                </div>
              </div>

              {/* Presets grid */}
              <div className="grid grid-cols-4 gap-3 max-w-xs mx-auto">
                {AVATAR_PRESETS.map((src, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setAvatar(src)}
                    className={`relative h-14 w-14 rounded-2xl overflow-hidden border-2 transition-all hover:scale-105 focus:outline-none ${
                      avatar === src ? "border-primary shadow-glow-primary scale-105" : "border-border"
                    }`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={src} alt={`Preset ${i + 1}`} className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>

              {avatar && (
                <button
                  type="button"
                  onClick={() => setAvatar(null)}
                  className="text-[10px] text-red-500 font-semibold hover:underline block mx-auto text-center"
                >
                  Clear Selection & Use Initials
                </button>
              )}

              <Button variant="outline" size="lg" type="button" onClick={nextStep} className="w-full mt-6" rightIcon={<ArrowRight className="h-4 w-4" />}>
                Continue
              </Button>
            </motion.div>
          )}

          {step === 2 && (
            /* STEP 2: Preferences (Role-Specific) */
            <motion.div
              key="step-details"
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 12 }}
              className="space-y-4"
            >
              <div className="text-center mb-4">
                <h2 className="text-lg font-bold text-foreground">Profile Details</h2>
                <p className="text-xs text-muted-foreground mt-1">Configure parameters for your {user?.role} portal</p>
              </div>

              {/* Patient Fields */}
              {user?.role === "Patient" && (
                <div className="space-y-3 text-left">
                  <div className="grid grid-cols-2 gap-3">
                    <Input label="Emergency Contact Name" placeholder="Rahul Mehta" {...register("emergencyContactName")} />
                    <Input label="Emergency Contact Phone" placeholder="+91 98765 43210" {...register("emergencyContactPhone")} />
                  </div>
                  <Input label="Allergies / Special Notes" placeholder="Latex allergy, Penicillin hypersensitivity" {...register("allergies")} />
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-medium text-foreground">Medical History Brief</label>
                    <textarea
                      placeholder="List any past surgeries, chronic conditions, or ongoing treatments..."
                      className="min-h-[80px] flex w-full rounded-xl border border-input bg-background px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                      {...register("medicalHistory")}
                    />
                  </div>
                </div>
              )}

              {/* Doctor Fields */}
              {user?.role === "Doctor" && (
                <div className="space-y-3 text-left">
                  <Input type="number" label="Standard Consultation Fees (INR)" placeholder="1500" leftIcon={<span className="text-xs font-bold font-mono">₹</span>} {...register("consultationFee")} />
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-medium text-foreground">Clinical Availability Slots</label>
                    <div className="rounded-xl border border-border p-3.5 bg-muted/20 space-y-2">
                      <label className="flex items-center gap-2 text-xs text-muted-foreground cursor-pointer">
                        <input type="checkbox" defaultChecked className="rounded border-border text-primary" />
                        <span>Weekdays (Monday - Friday): 9:00 AM - 5:00 PM</span>
                      </label>
                      <label className="flex items-center gap-2 text-xs text-muted-foreground cursor-pointer">
                        <input type="checkbox" defaultChecked className="rounded border-border text-primary" />
                        <span>Saturday Morning: 9:00 AM - 1:00 PM</span>
                      </label>
                    </div>
                  </div>
                </div>
              )}

              {/* Receptionist Fields */}
              {user?.role === "Receptionist" && (
                <div className="space-y-3 text-left">
                  <Input label="Workstation / Terminal Identifier" placeholder="WS-A1" {...register("workstationId")} />
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-medium text-foreground">Permissions Workspace Scope</label>
                    <div className="rounded-xl border border-border p-3.5 bg-muted/20 text-xs text-muted-foreground space-y-1.5">
                      <p>✓ Schedule new patient appointments</p>
                      <p>✓ Process invoice gateway payments</p>
                      <p>✓ Check-in live arrival queues</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Admin Fields */}
              {user?.role === "Admin" && (
                <div className="space-y-3 text-left">
                  <Input label="Main Clinic Organization Name" placeholder="Dr. Sharma's AI Dental Hub" {...register("orgName")} />
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-medium text-foreground">Admin Access Level</label>
                    <div className="rounded-xl border border-border p-3.5 bg-muted/20 text-xs text-muted-foreground space-y-1.5">
                      <p>Full Read/Write Access to clinic logs, staff accounts creation, financial dashboards, and WhatsApp AI pipeline configurations.</p>
                    </div>
                  </div>
                </div>
              )}

              <div className="flex gap-3 mt-6">
                <Button variant="outline" size="lg" type="button" onClick={prevStep} className="flex-1" leftIcon={<ArrowLeft className="h-4 w-4" />}>
                  Back
                </Button>
                <Button variant="outline" size="lg" type="button" onClick={nextStep} className="flex-1" rightIcon={<ArrowRight className="h-4 w-4" />}>
                  Continue
                </Button>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            /* STEP 3: Notification Alerts Channels */
            <motion.div
              key="step-alerts"
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 12 }}
              className="space-y-5"
            >
              <div className="text-center">
                <h2 className="text-lg font-bold text-foreground">Communication preferences</h2>
                <p className="text-xs text-muted-foreground mt-1">Configure notifications channels for system telemetry alerts</p>
              </div>

              {/* Checkbox preferences cards */}
              <div className="flex flex-col gap-3 text-left">
                {[
                  { name: "notifyWhatsApp", label: "WhatsApp Automated Alerts", desc: "Receive appointment updates, prescriptions, invoice receipts via WhatsApp." },
                  { name: "notifySms", label: "SMS Fallback Notification", desc: "Immediate SMS reminders in case of network discrepancies." },
                  { name: "notifyEmail", label: "Email Diagnostic Summary Reports", desc: "Detailed dental CBCT scan reports and monthly billing breakdowns." },
                ].map((item) => (
                  <label
                    key={item.name}
                    className="flex gap-4 rounded-xl border border-border bg-card p-4 hover:border-primary/20 transition-all cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      className="rounded border-border text-primary focus:ring-primary h-4.5 w-4.5 shrink-0 mt-1"
                      {...register(item.name as any)}
                    />
                    <div>
                      <h4 className="text-sm font-semibold text-foreground leading-none mb-1">
                        {item.label}
                      </h4>
                      <p className="text-[11px] text-muted-foreground leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </label>
                ))}
              </div>

              <div className="flex gap-3 mt-6">
                <Button variant="outline" size="lg" type="button" onClick={prevStep} className="flex-1" leftIcon={<ArrowLeft className="h-4 w-4" />}>
                  Back
                </Button>
                <Button variant="gradient" size="lg" type="submit" className="flex-1" loading={loading} rightIcon={<CheckCircle className="h-4 w-4" />}>
                  Save & Finish
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </form>
    </GlassCard>
  );
}
