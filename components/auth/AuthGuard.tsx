"use client";

import * as React from "react";
import { useRouter, usePathname } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { Skeleton } from "@/components/ui/skeleton";

interface AuthGuardProps {
  children: React.ReactNode;
}

export function AuthGuard({ children }: AuthGuardProps) {
  const { user, loading, isInitialized } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  React.useEffect(() => {
    if (!isInitialized || loading) return;

    if (!user) {
      // Not logged in -> Redirect to login page
      router.push(`/login?redirect=${encodeURIComponent(pathname)}`);
      return;
    }

    // Exempt specific routes from the verification/onboarding checks
    const isExemptRoute =
      pathname.startsWith("/verify-email") ||
      pathname.startsWith("/verify-phone") ||
      pathname.startsWith("/onboarding");

    if (isExemptRoute) return;

    if (!user.isEmailVerified) {
      router.push("/verify-email");
      return;
    }

    if (!user.isPhoneVerified) {
      router.push("/verify-phone");
      return;
    }

    if (!user.isOnboarded) {
      router.push("/onboarding");
      return;
    }
  }, [user, loading, isInitialized, pathname, router]);

  // Loading state
  if (!isInitialized || loading || (!user && pathname !== "/login")) {
    return (
      <div className="flex min-h-screen items-center justify-center p-6 bg-surface">
        <div className="w-full max-w-md space-y-4">
          <Skeleton className="h-10 w-2/3" />
          <Skeleton className="h-32 w-full" />
          <Skeleton className="h-10 w-full" />
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
