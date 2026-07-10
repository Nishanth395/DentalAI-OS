"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Lock, Eye, EyeOff, CheckCircle2, ArrowRight } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { GlassCard } from "@/components/cards/GlassCard";
import { useToast } from "@/components/ui/use-toast";

const resetSchema = z
  .object({
    password: z.string().min(6, "Password must be at least 6 characters"),
    confirmPassword: z.string().min(6, "Confirmation password is required"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

type ResetFormValues = z.infer<typeof resetSchema>;

export default function ResetPasswordPage() {
  const { resetPassword } = useAuth();
  const router = useRouter();
  const { toast } = useToast();
  const [loading, setLoading] = React.useState(false);
  const [showPassword, setShowPassword] = React.useState(false);
  const [completed, setCompleted] = React.useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ResetFormValues>({
    resolver: zodResolver(resetSchema),
  });

  const onSubmit = async (values: ResetFormValues) => {
    setLoading(true);
    try {
      await resetPassword(values.password);
      setCompleted(true);
      toast({
        title: "Password updated",
        description: "Your password has been successfully reset. Please log in again.",
      });
    } catch (err: any) {
      toast({
        variant: "error",
        title: "Reset Failed",
        description: err.message || "Failed to update your password.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <GlassCard padding="lg" animated className="border border-border/80 text-center">
      <div className="flex justify-center mb-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
          <Lock className="h-6 w-6" />
        </div>
      </div>

      <h1 className="text-xl font-bold tracking-tight text-foreground">Reset Password</h1>
      <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed max-w-[280px] mx-auto">
        {!completed
          ? "Create a strong new password below to secure your clinic dashboard."
          : "Your password has been secured successfully."}
      </p>

      {!completed ? (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 mt-6 text-left relative">
          <div className="relative">
            <Input
              type={showPassword ? "text" : "password"}
              label="New Password"
              placeholder="••••••••"
              leftIcon={<Lock className="h-4 w-4" />}
              error={errors.password?.message}
              {...register("password")}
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

          <Input
            type="password"
            label="Confirm New Password"
            placeholder="••••••••"
            leftIcon={<Lock className="h-4 w-4" />}
            error={errors.confirmPassword?.message}
            {...register("confirmPassword")}
          />

          <Button
            variant="gradient"
            size="lg"
            type="submit"
            className="w-full mt-2"
            loading={loading}
            rightIcon={<ArrowRight className="h-4 w-4" />}
          >
            Update Password
          </Button>
        </form>
      ) : (
        <div className="mt-8 space-y-3">
          <div className="flex items-center justify-center gap-2 text-xs font-semibold text-green-500 bg-green-500/10 rounded-xl p-3 border border-green-500/20 max-w-xs mx-auto mb-4">
            <CheckCircle2 className="h-4 w-4" /> Reset Successful
          </div>
          <Button variant="gradient" size="lg" className="w-full" asChild>
            <Link href="/login">Return to Log In</Link>
          </Button>
        </div>
      )}
    </GlassCard>
  );
}
