"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Mail, ArrowRight, ShieldCheck } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/cards/GlassCard";
import { useToast } from "@/components/ui/use-toast";

export default function VerifyEmailPage() {
  const { user, verifyEmail } = useAuth();
  const router = useRouter();
  const { toast } = useToast();
  const [loading, setLoading] = React.useState(false);
  const [otp, setOtp] = React.useState(["", "", "", "", "", ""]);
  const [timer, setTimer] = React.useState(30);

  // Timer countdown
  React.useEffect(() => {
    if (timer === 0) return;
    const interval = setInterval(() => {
      setTimer((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [timer]);

  React.useEffect(() => {
    toast({
      title: "Sandbox Mode Active",
      description: "Use simulated code '123456' to verify your email.",
    });
  }, []);

  const handleOtpChange = (element: HTMLInputElement, index: number) => {
    if (isNaN(Number(element.value))) return;

    const updated = [...otp];
    updated[index] = element.value;
    setOtp(updated);

    // Auto-focus next input
    if (element.value !== "" && element.nextSibling) {
      (element.nextSibling as HTMLInputElement).focus();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === "Backspace") {
      const updated = [...otp];
      updated[index] = "";
      setOtp(updated);
      
      // Auto-focus previous input
      if (e.currentTarget.previousSibling) {
        (e.currentTarget.previousSibling as HTMLInputElement).focus();
      }
    }
  };

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    const code = otp.join("");
    if (code.length < 6) {
      toast({
        variant: "error",
        title: "Incomplete Code",
        description: "Please enter the complete 6-digit verification code.",
      });
      return;
    }

    setLoading(true);
    try {
      await verifyEmail(code);
      toast({
        title: "Email Verified",
        description: "Your email address has been successfully verified.",
      });
      
      // Proceed to phone verification
      router.push("/verify-phone");
    } catch (err: any) {
      toast({
        variant: "error",
        title: "Verification Failed",
        description: err.message || "Invalid verification code. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleResend = () => {
    setTimer(30);
    toast({
      title: "Code Re-sent",
      description: "A new 6-digit OTP code has been sent to your email address.",
    });
  };

  // Skip helper for developer quick testing
  const skipVerification = async () => {
    setLoading(true);
    try {
      await verifyEmail("123456");
      router.push("/verify-phone");
    } catch (e) {}
    setLoading(false);
  };

  return (
    <GlassCard padding="lg" animated className="border border-border/80 text-center">
      <div className="flex justify-center mb-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
          <Mail className="h-6 w-6" />
        </div>
      </div>

      <h1 className="text-xl font-bold tracking-tight text-foreground">Verify your Email</h1>
      <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed max-w-[300px] mx-auto">
        We&apos;ve sent a 6-digit security code to <strong className="text-foreground">{user?.email || "your email"}</strong>.
      </p>

      <form onSubmit={handleVerify} className="mt-8 space-y-6">
        {/* OTP Input Fields */}
        <div className="flex gap-2.5 justify-center" aria-label="6 digit OTP verification code inputs">
          {otp.map((data, idx) => (
            <input
              key={idx}
              type="text"
              name="otp-cell"
              maxLength={1}
              value={data}
              onChange={(e) => handleOtpChange(e.target, idx)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              onFocus={(e) => e.target.select()}
              className="w-11 h-12 rounded-xl text-center font-bold text-lg border border-input bg-background focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-all shadow-sm"
            />
          ))}
        </div>

        <Button
          variant="gradient"
          size="lg"
          type="submit"
          className="w-full"
          loading={loading}
          rightIcon={<ArrowRight className="h-4 w-4" />}
        >
          Verify Email
        </Button>
      </form>

      {/* Resend Timer */}
      <div className="mt-6 flex flex-col items-center gap-1.5 text-xs">
        {timer > 0 ? (
          <p className="text-muted-foreground">
            Resend code in <strong className="text-foreground">{timer}s</strong>
          </p>
        ) : (
          <button
            onClick={handleResend}
            className="text-primary hover:underline font-bold transition-colors"
          >
            Resend Code
          </button>
        )}
      </div>

      <div className="border-t border-border/80 my-6" />

      {/* Dev helper sandbox skip */}
      <button
        onClick={skipVerification}
        className="text-[10px] text-muted-foreground/60 hover:text-primary transition-colors flex items-center gap-1 mx-auto"
      >
        <ShieldCheck className="h-3.5 w-3.5" /> Skip Email Verification (Sandbox)
      </button>
    </GlassCard>
  );
}
