"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles, Calendar, Stethoscope, Clock, CheckCircle,
  ArrowRight, ArrowLeft, Heart, User, ShieldCheck, Zap
} from "lucide-react";
import { useAppointments } from "@/contexts/AppointmentContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { GlassCard } from "@/components/cards/GlassCard";
import { useToast } from "@/components/ui/use-toast";
import { AnimatedBackground } from "@/components/shared/AnimatedBackground";
import { ThemeSwitch } from "@/components/shared/ThemeSwitch";

const TREATMENTS = [
  { id: "checkup", name: "Comprehensive Dental Checkup", duration: 30, fee: 999, desc: "AI 3D scan + full clinical evaluation.", emoji: "🦷" },
  { id: "aligners", name: "Clear Aligners Consultation", duration: 45, fee: 1999, desc: "Digital alignment simulation scan.", emoji: "💎" },
  { id: "implant", name: "Dental Implant Procedure", duration: 90, fee: 24999, desc: "Titanium implant screw + zircon crown.", emoji: "🔬" },
  { id: "whitening", name: "Professional Teeth Whitening", duration: 60, fee: 8499, desc: "Zoom in-office whitening (up to 8 shades).", emoji: "⚡" },
];

const DOCTORS = [
  { id: "d1", name: "Dr. Ananya Sharma", role: "Chief Orthodontist", exp: "14 yrs exp", avatar: "AS" },
  { id: "d2", name: "Dr. Suresh Kumar", role: "Implantologist & Surgeon", exp: "18 yrs exp", avatar: "SK" },
  { id: "d3", name: "Dr. Priya Nair", role: "Pedodontics Specialist", exp: "10 yrs exp", avatar: "PN" },
];

const TIME_SLOTS = [
  "09:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "02:00 PM",
  "03:30 PM",
  "04:30 PM",
  "05:00 PM"
];

export default function BookAppointmentPage() {
  const router = useRouter();
  const { toast } = useToast();
  const { addAppointment } = useAppointments();

  const [step, setStep] = React.useState(1);
  const [selectedTreatment, setSelectedTreatment] = React.useState<typeof TREATMENTS[0] | null>(null);
  const [selectedDoctor, setSelectedDoctor] = React.useState<typeof DOCTORS[0] | null>(null);
  const [selectedTime, setSelectedTime] = React.useState<string | null>(null);
  const [date, setDate] = React.useState("");
  const [notes, setNotes] = React.useState("");
  const [patientName, setPatientName] = React.useState("");
  const [loading, setLoading] = React.useState(false);

  const handleNext = () => setStep((prev) => prev + 1);
  const handlePrev = () => setStep((prev) => prev - 1);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTreatment || !selectedDoctor || !date || !selectedTime || !patientName) {
      toast({
        variant: "error",
        title: "Incomplete Details",
        description: "Please complete all steps before confirming your booking.",
      });
      return;
    }

    setLoading(true);
    try {
      await addAppointment({
        patientId: `pat-${Math.random().toString(36).substr(2, 5)}`,
        patientName,
        doctorId: selectedDoctor.id,
        doctorName: selectedDoctor.name,
        service: selectedTreatment.name,
        date,
        time: selectedTime,
        duration: selectedTreatment.duration,
        status: "requested",
        notes,
      });

      toast({
        title: "Appointment Requested",
        description: "Your booking request has been sent! Check WhatsApp for status updates.",
      });
      setStep(5); // Success step
    } catch (err: any) {
      toast({
        variant: "error",
        title: "Booking Failed",
        description: err.message || "Failed to schedule appointment.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center p-6 bg-background overflow-hidden">
      {/* Animated Orbs behind */}
      <div className="absolute inset-0 pointer-events-none z-0 opacity-40">
        <AnimatedBackground variant="mesh" />
      </div>

      <div className="w-full max-w-xl relative z-10">
        {/* Top Header Logo */}
        <div className="flex items-center justify-between mb-8 px-2">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-primary">
              <Zap className="h-4 w-4 text-white" />
            </div>
            <span className="text-base font-bold tracking-tight text-foreground">
              Dental<span className="gradient-text">AI</span> OS
            </span>
          </Link>
          <ThemeSwitch />
        </div>

        {/* Steps indicator */}
        {step < 5 && (
          <div className="flex items-center justify-between mb-8 px-4 text-xs font-bold text-muted-foreground/60">
            {[
              { num: 1, label: "Treatment" },
              { num: 2, label: "Doctor" },
              { num: 3, label: "Schedule" },
              { num: 4, label: "Confirm" },
            ].map((s) => (
              <span key={s.num} className={step === s.num ? "text-primary font-black scale-105" : ""}>
                {s.num}. {s.label}
              </span>
            ))}
          </div>
        )}

        <GlassCard padding="lg" animated className="border border-border/80 min-h-[460px] flex flex-col justify-between">
          <AnimatePresence mode="wait">
            {step === 1 && (
              /* STEP 1: Treatment Selection */
              <motion.div
                key="step-treatment"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-4"
              >
                <div className="text-center mb-6">
                  <h2 className="text-lg font-bold text-foreground">Select Dental Treatment</h2>
                  <p className="text-xs text-muted-foreground mt-1">Choose a diagnostic or therapeutic procedure</p>
                </div>

                <div className="grid grid-cols-1 gap-3">
                  {TREATMENTS.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedTreatment(item)}
                      className={`flex items-center gap-4 rounded-xl border p-4 text-left hover:scale-[1.01] transition-all duration-200 focus:outline-none ${
                        selectedTreatment?.id === item.id
                          ? "border-primary bg-primary/5"
                          : "border-border bg-card hover:border-border/80"
                      }`}
                    >
                      <span className="text-3xl shrink-0">{item.emoji}</span>
                      <div className="min-w-0 flex-grow">
                        <h4 className="text-sm font-semibold text-foreground leading-tight mb-1">{item.name}</h4>
                        <p className="text-xs text-muted-foreground leading-tight">{item.desc}</p>
                      </div>
                      <span className="text-xs font-black text-foreground shrink-0">₹{item.fee}</span>
                    </button>
                  ))}
                </div>

                <Button
                  variant="gradient"
                  size="lg"
                  className="w-full mt-6"
                  onClick={handleNext}
                  disabled={!selectedTreatment}
                  rightIcon={<ArrowRight className="h-4 w-4" />}
                >
                  Continue
                </Button>
              </motion.div>
            )}

            {step === 2 && (
              /* STEP 2: Doctor Selection */
              <motion.div
                key="step-doctor"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-4"
              >
                <div className="text-center mb-6">
                  <h2 className="text-lg font-bold text-foreground">Choose Specialist</h2>
                  <p className="text-xs text-muted-foreground mt-1">Select an MDS clinician for your care</p>
                </div>

                <div className="grid grid-cols-1 gap-3">
                  {DOCTORS.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedDoctor(item)}
                      className={`flex items-center gap-4 rounded-xl border p-4 text-left hover:scale-[1.01] transition-all duration-200 focus:outline-none ${
                        selectedDoctor?.id === item.id
                          ? "border-primary bg-primary/5"
                          : "border-border bg-card hover:border-border/80"
                      }`}
                    >
                      <div className="h-10 w-10 shrink-0 rounded-xl bg-gradient-primary flex items-center justify-center font-bold text-white text-sm">
                        {item.avatar}
                      </div>
                      <div className="min-w-0 flex-grow">
                        <h4 className="text-sm font-semibold text-foreground leading-tight mb-1">{item.name}</h4>
                        <p className="text-xs text-muted-foreground leading-none">{item.role}</p>
                      </div>
                      <span className="text-[10px] font-bold text-muted-foreground shrink-0 bg-muted px-2 py-0.5 rounded-full">
                        {item.exp}
                      </span>
                    </button>
                  ))}
                </div>

                <div className="flex gap-3 mt-6">
                  <Button variant="outline" size="lg" className="flex-1" onClick={handlePrev} leftIcon={<ArrowLeft className="h-4 w-4" />}>
                    Back
                  </Button>
                  <Button variant="gradient" size="lg" className="flex-1" onClick={handleNext} disabled={!selectedDoctor} rightIcon={<ArrowRight className="h-4 w-4" />}>
                    Continue
                  </Button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              /* STEP 3: Date & Time Picker */
              <motion.div
                key="step-schedule"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-4"
              >
                <div className="text-center mb-6">
                  <h2 className="text-lg font-bold text-foreground">Select Appointment Schedule</h2>
                  <p className="text-xs text-muted-foreground mt-1">Pick a date and choose an available time slot</p>
                </div>

                <Input
                  type="date"
                  label="Appointment Date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  required
                />

                <div className="flex flex-col gap-1.5 mt-4">
                  <label className="text-xs font-semibold text-foreground">Available Time Slots</label>
                  <div className="grid grid-cols-4 gap-2">
                    {TIME_SLOTS.map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setSelectedTime(t)}
                        className={`text-xs py-2 rounded-xl border text-center font-bold transition-all duration-200 ${
                          selectedTime === t
                            ? "bg-primary border-primary text-white shadow-sm"
                            : "border-border bg-card text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3 mt-6">
                  <Button variant="outline" size="lg" className="flex-1" onClick={handlePrev} leftIcon={<ArrowLeft className="h-4 w-4" />}>
                    Back
                  </Button>
                  <Button variant="gradient" size="lg" className="flex-1" onClick={handleNext} disabled={!date || !selectedTime} rightIcon={<ArrowRight className="h-4 w-4" />}>
                    Continue
                  </Button>
                </div>
              </motion.div>
            )}

            {step === 4 && (
              /* STEP 4: Patient Details & Confirm */
              <motion.div
                key="step-confirm"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-4"
              >
                <div className="text-center mb-4">
                  <h2 className="text-lg font-bold text-foreground">Confirm Booking Details</h2>
                  <p className="text-xs text-muted-foreground mt-1">Enter your details and review the summary</p>
                </div>

                <div className="space-y-3">
                  <Input
                    label="Patient Full Name"
                    placeholder="Enter your name..."
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    required
                  />

                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-medium text-foreground">Brief notes for Doctor (Optional)</label>
                    <textarea
                      placeholder="List any dental pain, severe bleeding, or request details..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="min-h-[80px] flex w-full rounded-xl border border-input bg-background px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                    />
                  </div>
                </div>

                {/* Summary Box */}
                <div className="rounded-2xl border border-border p-4 bg-muted/20 text-xs text-muted-foreground space-y-1.5 mt-4">
                  <p>🦷 <strong>Treatment:</strong> {selectedTreatment?.name}</p>
                  <p>👨‍⚕️ <strong>Specialist:</strong> {selectedDoctor?.name}</p>
                  <p>📅 <strong>Schedule:</strong> {date} at {selectedTime}</p>
                  <p>💰 <strong>Estimated Fee:</strong> ₹{selectedTreatment?.fee}</p>
                </div>

                <div className="flex gap-3 mt-6">
                  <Button variant="outline" size="lg" className="flex-1" onClick={handlePrev} leftIcon={<ArrowLeft className="h-4 w-4" />}>
                    Back
                  </Button>
                  <Button variant="gradient" size="lg" className="flex-1" onClick={handleSubmit} loading={loading} rightIcon={<CheckCircle className="h-4 w-4" />}>
                    Confirm Request
                  </Button>
                </div>
              </motion.div>
            )}

            {step === 5 && (
              /* STEP 5: Success Page */
              <motion.div
                key="step-success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-6 space-y-6"
              >
                <div className="flex justify-center">
                  <div className="h-16 w-16 rounded-full bg-green-500/10 text-green-500 flex items-center justify-center border border-green-500/20">
                    <CheckCircle className="h-10 w-10" />
                  </div>
                </div>

                <div className="space-y-2">
                  <h2 className="text-xl font-bold text-foreground">Appointment Requested Successfully!</h2>
                  <p className="text-xs text-muted-foreground leading-relaxed max-w-sm mx-auto">
                    We have successfully queued your request. Our AI scheduling assistant is matching the slots and will dispatch your confirmation details via WhatsApp & SMS.
                  </p>
                </div>

                <div className="flex flex-col gap-2 pt-4">
                  <Button variant="gradient" size="lg" asChild>
                    <Link href="/dashboard/appointments">Go to Appointments Hub</Link>
                  </Button>
                  <Button variant="outline" size="lg" onClick={() => {
                    setStep(1);
                    setSelectedTreatment(null);
                    setSelectedDoctor(null);
                    setSelectedTime(null);
                    setDate("");
                    setNotes("");
                    setPatientName("");
                  }}>
                    Book Another Slot
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </GlassCard>
      </div>
    </div>
  );
}
