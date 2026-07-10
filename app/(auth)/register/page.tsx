"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import * as z from "zod";
import {
  User, Stethoscope, ShieldAlert, MonitorSmartphone, Mail, Lock,
  Phone, Calendar, Award, Building, Key, ArrowRight, ArrowLeft
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { GlassCard } from "@/components/cards/GlassCard";
import { useToast } from "@/components/ui/use-toast";
import type { Role } from "@/types";

// Dynamic Schemas
const baseSchema = {
  firstName: z.string().min(2, "First name must be at least 2 characters"),
  lastName: z.string().min(2, "Last name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
};

const patientSchema = z.object({
  ...baseSchema,
  phone: z.string().min(10, "Please enter a valid phone number"),
  dob: z.string().min(1, "Date of birth is required"),
  gender: z.string().min(1, "Gender is required"),
});

const doctorSchema = z.object({
  ...baseSchema,
  licenseNumber: z.string().min(5, "Valid license registration number is required"),
  specialization: z.string().min(1, "Please select your specialization"),
});

const receptionistSchema = z.object({
  ...baseSchema,
  staffId: z.string().min(4, "Staff ID code is required"),
  branchId: z.string().min(1, "Please select an assigned clinic branch"),
});

const adminSchema = z.object({
  ...baseSchema,
  accessKey: z.string().min(8, "Valid administrator security key is required"),
});

type PatientFormValues = z.infer<typeof patientSchema>;
type DoctorFormValues = z.infer<typeof doctorSchema>;
type ReceptionistFormValues = z.infer<typeof receptionistSchema>;
type AdminFormValues = z.infer<typeof adminSchema>;

const ROLES_LIST = [
  {
    id: "Patient" as Role,
    title: "Patient Portal",
    desc: "Schedule consultations, view treatment plans, and track invoices.",
    icon: User,
    color: "text-blue-500 bg-blue-500/10 hover:border-blue-500/30",
  },
  {
    id: "Doctor" as Role,
    title: "Doctor Hub",
    desc: "Manage patients, record voice notes, and review diagnostics copilot.",
    icon: Stethoscope,
    color: "text-teal-500 bg-teal-500/10 hover:border-teal-500/30",
  },
  {
    id: "Receptionist" as Role,
    title: "Reception Console",
    desc: "Coordinate appointments, manage queues, and billing invoicing.",
    icon: MonitorSmartphone,
    color: "text-violet-500 bg-violet-500/10 hover:border-violet-500/30",
  },
  {
    id: "Admin" as Role,
    title: "Admin Terminal",
    desc: "Configure clinics, manage staff permissions, and HIPAA audits.",
    icon: ShieldAlert,
    color: "text-rose-500 bg-rose-500/10 hover:border-rose-500/30",
  },
];

export default function RegisterPage() {
  const { register: authRegister } = useAuth();
  const router = useRouter();
  const { toast } = useToast();
  const [role, setRole] = React.useState<Role | null>(null);
  const [loading, setLoading] = React.useState(false);

  // Form hooks
  const patientForm = useForm<PatientFormValues>({ resolver: zodResolver(patientSchema) });
  const doctorForm = useForm<DoctorFormValues>({ resolver: zodResolver(doctorSchema) });
  const receptionistForm = useForm<ReceptionistFormValues>({ resolver: zodResolver(receptionistSchema) });
  const adminForm = useForm<AdminFormValues>({ resolver: zodResolver(adminSchema) });

  const handleRegistrationSubmit = async (data: any) => {
    if (!role) return;
    setLoading(true);
    try {
      const user = await authRegister(role, data);
      toast({
        title: "Registration Complete",
        description: `Welcome to DentalAI OS, ${user.name}! Proceed to complete onboarding.`,
      });
      // Direct user to verification setup flow
      router.push("/verify-email");
    } catch (err: any) {
      toast({
        variant: "error",
        title: "Registration Failed",
        description: err.message || "Something went wrong. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <GlassCard padding="lg" animated className="border border-border/80 min-h-[500px] flex flex-col justify-between">
      <AnimatePresence mode="wait">
        {!role ? (
          /* STEP 1: Select Role */
          <motion.div
            key="role-selection"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
            className="flex flex-col gap-6"
          >
            <div className="text-center">
              <h1 className="text-xl font-bold text-foreground">Select your portal</h1>
              <p className="text-xs text-muted-foreground mt-1">Pick a role to configure your clinical environment</p>
            </div>

            <div className="grid grid-cols-1 gap-3">
              {ROLES_LIST.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => setRole(item.id)}
                    className={`flex items-center gap-4 rounded-xl border border-border bg-card p-4 text-left hover:shadow-sm hover:scale-[1.01] transition-all duration-200 focus:outline-none ${item.color}`}
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-card border border-border">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h4 className="text-sm font-semibold text-foreground leading-none mb-1">
                        {item.title}
                      </h4>
                      <p className="text-xs text-muted-foreground leading-snug">
                        {item.desc}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="border-t border-border/80 my-4" />
            <p className="text-center text-xs text-muted-foreground">
              Already have an account?{" "}
              <Link href="/login" className="text-primary hover:underline font-bold transition-colors">
                Sign in
              </Link>
            </p>
          </motion.div>
        ) : (
          /* STEP 2: Dynamic Form Fields */
          <motion.div
            key="role-form"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
            className="flex flex-col h-full"
          >
            {/* Header info */}
            <div className="flex items-center gap-3 mb-6">
              <Button
                variant="outline"
                size="icon-sm"
                onClick={() => setRole(null)}
                aria-label="Back to role selection"
              >
                <ArrowLeft className="h-4 w-4" />
              </Button>
              <div>
                <h2 className="text-base font-bold text-foreground">Sign Up</h2>
                <p className="text-[10px] text-muted-foreground">Creating {role} Account</p>
              </div>
            </div>

            {/* Dynamic Patient Form */}
            {role === "Patient" && (
              <form onSubmit={patientForm.handleSubmit(handleRegistrationSubmit)} className="space-y-3.5">
                <div className="grid grid-cols-2 gap-3">
                  <Input label="First Name" placeholder="Ananya" {...patientForm.register("firstName")} error={patientForm.formState.errors.firstName?.message} />
                  <Input label="Last Name" placeholder="Sharma" {...patientForm.register("lastName")} error={patientForm.formState.errors.lastName?.message} />
                </div>
                <Input type="email" label="Email Address" placeholder="ananya@example.com" leftIcon={<Mail className="h-4 w-4" />} {...patientForm.register("email")} error={patientForm.formState.errors.email?.message} />
                <Input type="password" label="Password" placeholder="••••••••" leftIcon={<Lock className="h-4 w-4" />} {...patientForm.register("password")} error={patientForm.formState.errors.password?.message} />
                <Input type="tel" label="Phone Number" placeholder="+91 98765 43210" leftIcon={<Phone className="h-4 w-4" />} {...patientForm.register("phone")} error={patientForm.formState.errors.phone?.message} />
                
                <div className="grid grid-cols-2 gap-3">
                  <Input type="date" label="Date of Birth" {...patientForm.register("dob")} error={patientForm.formState.errors.dob?.message} />
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-medium text-foreground">Gender</label>
                    <select {...patientForm.register("gender")} className="flex h-10 w-full rounded-xl border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring">
                      <option value="">Select Gender</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="other">Other</option>
                    </select>
                    {patientForm.formState.errors.gender?.message && (
                      <p className="text-[10px] text-red-500">{patientForm.formState.errors.gender.message}</p>
                    )}
                  </div>
                </div>

                <Button variant="gradient" size="lg" type="submit" className="w-full mt-3 animate-fade-down" loading={loading} rightIcon={<ArrowRight className="h-4 w-4" />}>
                  Register & Verify
                </Button>
              </form>
            )}

            {/* Dynamic Doctor Form */}
            {role === "Doctor" && (
              <form onSubmit={doctorForm.handleSubmit(handleRegistrationSubmit)} className="space-y-3.5">
                <div className="grid grid-cols-2 gap-3">
                  <Input label="First Name" placeholder="Dr. Ananya" {...doctorForm.register("firstName")} error={doctorForm.formState.errors.firstName?.message} />
                  <Input label="Last Name" placeholder="Sharma" {...doctorForm.register("lastName")} error={doctorForm.formState.errors.lastName?.message} />
                </div>
                <Input type="email" label="Clinical Email" placeholder="ananya@dentalai.com" leftIcon={<Mail className="h-4 w-4" />} {...doctorForm.register("email")} error={doctorForm.formState.errors.email?.message} />
                <Input type="password" label="Password" placeholder="••••••••" leftIcon={<Lock className="h-4 w-4" />} {...doctorForm.register("password")} error={doctorForm.formState.errors.password?.message} />
                <Input label="License Registration Number" placeholder="DCI-98765-A" leftIcon={<Award className="h-4 w-4" />} {...doctorForm.register("licenseNumber")} error={doctorForm.formState.errors.licenseNumber?.message} />
                
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-medium text-foreground">Specialization</label>
                  <select {...doctorForm.register("specialization")} className="flex h-10 w-full rounded-xl border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring">
                    <option value="">Select Specialization</option>
                    <option value="Orthodontist">Orthodontics & Dentofacial Orthopedics</option>
                    <option value="Oral Surgeon">Oral & Maxillofacial Surgery</option>
                    <option value="Endodontist">Conservative Dentistry & Endodontics</option>
                    <option value="Periodontist">Periodontology</option>
                    <option value="Pediatric Dentist">Pedodontics & Preventive Dentistry</option>
                  </select>
                  {doctorForm.formState.errors.specialization?.message && (
                    <p className="text-[10px] text-red-500">{doctorForm.formState.errors.specialization.message}</p>
                  )}
                </div>

                <Button variant="gradient" size="lg" type="submit" className="w-full mt-3 animate-fade-down" loading={loading} rightIcon={<ArrowRight className="h-4 w-4" />}>
                  Register & Verify
                </Button>
              </form>
            )}

            {/* Dynamic Receptionist Form */}
            {role === "Receptionist" && (
              <form onSubmit={receptionistForm.handleSubmit(handleRegistrationSubmit)} className="space-y-3.5">
                <div className="grid grid-cols-2 gap-3">
                  <Input label="First Name" placeholder="Sujata" {...receptionistForm.register("firstName")} error={receptionistForm.formState.errors.firstName?.message} />
                  <Input label="Last Name" placeholder="Rao" {...receptionistForm.register("lastName")} error={receptionistForm.formState.errors.lastName?.message} />
                </div>
                <Input type="email" label="Work Email" placeholder="sujata.rao@clinic.com" leftIcon={<Mail className="h-4 w-4" />} {...receptionistForm.register("email")} error={receptionistForm.formState.errors.email?.message} />
                <Input type="password" label="Password" placeholder="••••••••" leftIcon={<Lock className="h-4 w-4" />} {...receptionistForm.register("password")} error={receptionistForm.formState.errors.password?.message} />
                <Input label="Staff ID Badge Number" placeholder="STF-4309" leftIcon={<Building className="h-4 w-4" />} {...receptionistForm.register("staffId")} error={receptionistForm.formState.errors.staffId?.message} />
                
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-medium text-foreground">Assigned Clinic Hub Branch</label>
                  <select {...receptionistForm.register("branchId")} className="flex h-10 w-full rounded-xl border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring">
                    <option value="">Select Branch</option>
                    <option value="indiranagar">Bengaluru - Indiranagar Branch</option>
                    <option value="koramangala">Bengaluru - Koramangala Branch</option>
                    <option value="jayanagar">Bengaluru - Jayanagar Branch</option>
                  </select>
                  {receptionistForm.formState.errors.branchId?.message && (
                    <p className="text-[10px] text-red-500">{receptionistForm.formState.errors.branchId.message}</p>
                  )}
                </div>

                <Button variant="gradient" size="lg" type="submit" className="w-full mt-3 animate-fade-down" loading={loading} rightIcon={<ArrowRight className="h-4 w-4" />}>
                  Register & Verify
                </Button>
              </form>
            )}

            {/* Dynamic Admin Form */}
            {role === "Admin" && (
              <form onSubmit={adminForm.handleSubmit(handleRegistrationSubmit)} className="space-y-3.5">
                <div className="grid grid-cols-2 gap-3">
                  <Input label="First Name" placeholder="Admin" {...adminForm.register("firstName")} error={adminForm.formState.errors.firstName?.message} />
                  <Input label="Last Name" placeholder="User" {...adminForm.register("lastName")} error={adminForm.formState.errors.lastName?.message} />
                </div>
                <Input type="email" label="Admin Email" placeholder="admin@clinic.com" leftIcon={<Mail className="h-4 w-4" />} {...adminForm.register("email")} error={adminForm.formState.errors.email?.message} />
                <Input type="password" label="Password" placeholder="••••••••" leftIcon={<Lock className="h-4 w-4" />} {...adminForm.register("password")} error={adminForm.formState.errors.password?.message} />
                <Input type="password" label="Organization Access Key" placeholder="••••••••••••" leftIcon={<Key className="h-4 w-4" />} {...adminForm.register("accessKey")} error={adminForm.formState.errors.accessKey?.message} />

                <Button variant="gradient" size="lg" type="submit" className="w-full mt-3 animate-fade-down" loading={loading} rightIcon={<ArrowRight className="h-4 w-4" />}>
                  Register & Verify
                </Button>
              </form>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </GlassCard>
  );
}
