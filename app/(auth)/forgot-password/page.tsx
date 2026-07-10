"use client";

import * as React from "react";
import Link from "next/link";
import { Mail, ArrowRight, ArrowLeft } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { GlassCard } from "@/components/cards/GlassCard";
import { useToast } from "@/components/ui/use-toast";

const forgotSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
});

type ForgotFormValues = z.infer<typeof forgotSchema>;

export default function ForgotPasswordPage() {
  const { forgotPassword } = useAuth();
  const { toast } = useToast();
  const [loading, setLoading] = React.useState(false);
  const [sent, setSent] = React.useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotFormValues>({
    resolver: zodResolver(forgotSchema),
  });

  const onSubmit = async (values: ForgotFormValues) => {
    setLoading(true);
    try {
      await forgotPassword(values.email);
      setSent(true);
      toast({
        title: "Reset link sent",
        description: `We've sent a password recovery link to ${values.email}.`,
      });
    } catch (err: any) {
      toast({
        variant: "error",
        title: "Request Failed",
        description: err.message || "Failed to submit recovery request.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <GlassCard padding="lg" animated className="border border-border/80 text-center">
      <div className="flex justify-center mb-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
          <Mail className="h-6 w-6" />
        </div>
      </div>

      <h1 className="text-xl font-bold tracking-tight text-foreground">Forgot Password</h1>
      <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed max-w-[280px] mx-auto">
        {!sent
          ? "Enter your email address and we'll send you a link to reset your password."
          : "Check your email inbox for the recovery link we sent."}
      </p>

      {!sent ? (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 mt-6 text-left">
          <Input
            type="email"
            label="Email Address"
            placeholder="yourname@clinic.com"
            leftIcon={<Mail className="h-4 w-4" />}
            error={errors.email?.message}
            {...register("email")}
          />
          <Button
            variant="gradient"
            size="lg"
            type="submit"
            className="w-full"
            loading={loading}
            rightIcon={<ArrowRight className="h-4 w-4" />}
          >
            Send Recovery Link
          </Button>
        </form>
      ) : (
        <div className="mt-8 space-y-3">
          <Button variant="gradient" size="lg" className="w-full" asChild>
            <Link href="/reset-password">Go to Reset Password Screen</Link>
          </Button>
          <Button variant="outline" size="lg" className="w-full" onClick={() => setSent(false)}>
            Re-enter Email Address
          </Button>
        </div>
      )}

      <div className="border-t border-border/80 my-6" />
      
      <Link
        href="/login"
        className="inline-flex items-center gap-1.5 text-xs text-primary hover:text-primary/80 font-bold transition-all duration-200"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Back to Log In
      </Link>
    </GlassCard>
  );
}
