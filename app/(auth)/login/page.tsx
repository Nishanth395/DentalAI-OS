"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Mail, Lock, Eye, EyeOff, ArrowRight, Zap, CheckCircle2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { GlassCard } from "@/components/cards/GlassCard";
import { useToast } from "@/components/ui/use-toast";

const loginSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  rememberMe: z.boolean().optional(),
});

type LoginFormValues = z.infer<typeof loginSchema>;

function LoginForm() {
  const { login } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const { toast } = useToast();
  const [showPassword, setShowPassword] = React.useState(false);
  const [loading, setLoading] = React.useState(false);

  const {
    register: formRegister,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
      rememberMe: false,
    },
  });

  const onSubmit = async (values: LoginFormValues) => {
    setLoading(true);
    try {
      const user = await login(values.email, values.password, values.rememberMe);
      toast({
        title: "Logged in successfully",
        description: `Welcome back, ${user.name}!`,
      });

      // Role-based routing
      const redirect = searchParams.get("redirect");
      if (redirect) {
        router.push(redirect);
        return;
      }

      if (!user.isEmailVerified) {
        router.push("/verify-email");
      } else if (!user.isPhoneVerified) {
        router.push("/verify-phone");
      } else if (!user.isOnboarded) {
        router.push("/onboarding");
      } else {
        // Redirection based on role
        if (user.role === "Patient") router.push("/dashboard/patient");
        else if (user.role === "Doctor") router.push("/dashboard/doctor");
        else if (user.role === "Receptionist") router.push("/dashboard/reception");
        else if (user.role === "Admin") router.push("/dashboard/admin");
      }
    } catch (err: any) {
      toast({
        variant: "error",
        title: "Authentication Failed",
        description: err.message || "Invalid credentials. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  // Autocomplete developer shortcut helpers
  const fillCredentials = (type: "patient" | "doctor" | "reception" | "admin", isNew = false) => {
    const suffix = isNew ? "+new@dentalai.com" : "@dentalai.com";
    const mapping = {
      patient: `patient${suffix}`,
      doctor: `doctor${suffix}`,
      reception: `reception${suffix}`,
      admin: `admin${suffix}`,
    };
    
    // Set form fields manually or just let user click
    toast({
      title: "Credential Tip",
      description: `Use email: ${mapping[type]} with any password to sign in.`,
    });
  };

  return (
    <GlassCard padding="lg" animated className="border border-border/80">
      {/* Brand logo for mobile view only */}
      <div className="flex lg:hidden items-center justify-center gap-2 mb-6">
        <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-primary">
          <Zap className="h-4 w-4 text-white" />
        </div>
        <span className="text-sm font-bold text-foreground">DentalAI OS</span>
      </div>

      <div className="text-center mb-8">
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Welcome back</h1>
        <p className="text-xs text-muted-foreground mt-1">Sign in to manage your clinic portal</p>
      </div>

      {/* Main form */}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" aria-label="Login credentials form">
        <Input
          type="email"
          label="Email Address"
          placeholder="doctor@clinic.com"
          leftIcon={<Mail className="h-4 w-4" />}
          error={errors.email?.message}
          {...formRegister("email")}
        />

        <div className="relative">
          <Input
            type={showPassword ? "text" : "password"}
            label="Password"
            placeholder="••••••••"
            leftIcon={<Lock className="h-4 w-4" />}
            error={errors.password?.message}
            {...formRegister("password")}
          />
          <button
            type="button"
            className="absolute right-3.5 top-9.5 text-muted-foreground hover:text-foreground transition-colors"
            onClick={() => setShowPassword(!showPassword)}
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </div>

        <div className="flex items-center justify-between text-xs">
          <label className="flex items-center gap-2 cursor-pointer select-none">
            <input
              type="checkbox"
              className="rounded border-border text-primary focus:ring-primary h-4.5 w-4.5"
              {...formRegister("rememberMe")}
            />
            <span className="text-muted-foreground font-medium">Remember me</span>
          </label>
          <Link href="/forgot-password" className="text-primary hover:underline font-semibold">
            Forgot password?
          </Link>
        </div>

        <Button
          variant="gradient"
          size="lg"
          type="submit"
          className="w-full mt-2"
          loading={loading}
          rightIcon={<ArrowRight className="h-4 w-4" />}
        >
          Sign In
        </Button>
      </form>

      {/* Google Login Placeholder */}
      <div className="mt-4">
        <Button
          variant="outline"
          size="lg"
          className="w-full gap-2 border-border"
          onClick={() => {
            toast({
              title: "Social Log In",
              description: "Google Authentication integration is coming soon.",
            });
          }}
        >
          <svg className="h-4 w-4" viewBox="0 0 24 24">
            <path
              fill="currentColor"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            />
            <path
              fill="currentColor"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="currentColor"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
            />
            <path
              fill="currentColor"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
            />
          </svg>
          Continue with Google
        </Button>
      </div>

      {/* Register Redirect link */}
      <div className="border-t border-border/80 my-6" />
      <p className="text-center text-xs text-muted-foreground">
        Don&apos;t have an account?{" "}
        <Link href="/register" className="text-primary hover:underline font-bold transition-colors">
          Create one free
        </Link>
      </p>

      {/* Developer helper shortcuts block */}
      <div className="mt-6 rounded-xl border border-dashed border-border bg-muted/40 p-3.5">
        <p className="text-[10px] font-bold text-foreground uppercase tracking-wider mb-2 flex items-center gap-1">
          <CheckCircle2 className="h-3.5 w-3.5 text-primary" /> Dev Sandbox Helper
        </p>
        <div className="grid grid-cols-2 gap-1.5 text-[10px]">
          <button
            onClick={() => fillCredentials("doctor")}
            className="rounded-lg bg-card border border-border px-2 py-1 text-left hover:bg-muted text-foreground"
          >
            👨‍⚕️ Doctor Account
          </button>
          <button
            onClick={() => fillCredentials("patient")}
            className="rounded-lg bg-card border border-border px-2 py-1 text-left hover:bg-muted text-foreground"
          >
            🧑 Patient Account
          </button>
          <button
            onClick={() => fillCredentials("reception")}
            className="rounded-lg bg-card border border-border px-2 py-1 text-left hover:bg-muted text-foreground"
          >
            👩‍💼 Receptionist
          </button>
          <button
            onClick={() => fillCredentials("admin")}
            className="rounded-lg bg-card border border-border px-2 py-1 text-left hover:bg-muted text-foreground"
          >
            ⚙️ Admin Account
          </button>
          <button
            onClick={() => fillCredentials("doctor", true)}
            className="rounded-lg bg-card border border-primary/20 hover:border-primary/40 px-2 py-1 text-left bg-primary/5 text-primary col-span-2"
          >
            ✨ Trigger Dynamic Onboarding Flow
          </button>
        </div>
      </div>
    </GlassCard>
  );
}

export default function LoginPage() {
  return (
    <React.Suspense fallback={<div className="h-40 flex items-center justify-center"><div className="h-6 w-6 animate-spin rounded-full border-2 border-primary border-t-transparent"/></div>}>
      <LoginForm />
    </React.Suspense>
  );
}
