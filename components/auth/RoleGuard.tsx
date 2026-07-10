"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ShieldAlert } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/shared/EmptyState";
import type { Role } from "@/types";

interface RoleGuardProps {
  children: React.ReactNode;
  allowedRoles: Role[];
}

export function RoleGuard({ children, allowedRoles }: RoleGuardProps) {
  const { user } = useAuth();
  const router = useRouter();

  if (!user) return null;

  const hasAccess = allowedRoles.includes(user.role);

  if (!hasAccess) {
    // Dynamic default dashboard redirection
    const defaultDashboard =
      user.role === "Patient"
        ? "/dashboard/patient"
        : user.role === "Doctor"
        ? "/dashboard/doctor"
        : user.role === "Receptionist"
        ? "/dashboard/reception"
        : "/dashboard/admin";

    return (
      <div className="flex min-h-[70vh] items-center justify-center p-6">
        <div className="w-full max-w-md rounded-3xl glass border border-border p-8 text-center shadow-glass-md">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-red-500/10 text-red-500 mb-6">
            <ShieldAlert className="h-7 w-7" aria-hidden="true" />
          </div>
          
          <h2 className="text-xl font-bold text-foreground mb-2">Access Denied</h2>
          <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
            Your account role ({user.role}) does not have permission to access this resource. Required roles: {allowedRoles.join(", ")}.
          </p>

          <div className="flex flex-col gap-2">
            <Button variant="gradient" className="w-full" asChild>
              <Link href={defaultDashboard}>Go to my Dashboard</Link>
            </Button>
            <Button variant="outline" className="w-full" onClick={() => router.back()}>
              Go Back
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
