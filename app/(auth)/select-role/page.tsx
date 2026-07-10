"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { User, Stethoscope, ShieldAlert, MonitorSmartphone, ArrowRight } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/cards/GlassCard";
import { useToast } from "@/components/ui/use-toast";
import type { Role } from "@/types";

const ROLE_ITEMS = [
  { id: "Patient" as Role, title: "Patient Portal", icon: User, color: "text-blue-500 bg-blue-500/10", route: "/dashboard/patient" },
  { id: "Doctor" as Role, title: "Doctor Hub", icon: Stethoscope, color: "text-teal-500 bg-teal-500/10", route: "/dashboard/doctor" },
  { id: "Receptionist" as Role, title: "Reception Console", icon: MonitorSmartphone, color: "text-violet-500 bg-violet-500/10", route: "/dashboard/reception" },
  { id: "Admin" as Role, title: "Admin Terminal", icon: ShieldAlert, color: "text-rose-500 bg-rose-500/10", route: "/dashboard/admin" },
];

export default function SelectRolePage() {
  const { user } = useAuth();
  const router = useRouter();
  const { toast } = useToast();

  const handleRoleSelect = (route: string, roleName: Role) => {
    toast({
      title: "Switching Workspace",
      description: `Navigating to your ${roleName} space.`,
    });
    router.push(route);
  };

  return (
    <GlassCard padding="lg" animated className="border border-border/80 text-center">
      <h1 className="text-xl font-bold tracking-tight text-foreground">Select Active Workspace</h1>
      <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed max-w-[280px] mx-auto">
        Choose which workspace terminal you want to load for this session.
      </p>

      <div className="grid grid-cols-1 gap-3 mt-6">
        {ROLE_ITEMS.map((item) => {
          const Icon = item.icon;
          const isUserRole = user?.role === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => handleRoleSelect(item.route, item.id)}
              className={`flex items-center gap-4 rounded-xl border p-4 text-left hover:scale-[1.01] transition-all duration-200 focus:outline-none ${
                isUserRole
                  ? "border-primary bg-primary/5 hover:border-primary/30"
                  : "border-border bg-card hover:border-border/80"
              }`}
            >
              <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${item.color}`}>
                <Icon className="h-5 w-5" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-semibold text-foreground leading-none">
                    {item.title}
                  </h4>
                  {isUserRole && (
                    <span className="text-[8px] font-black text-primary bg-primary/10 border border-primary/20 px-2 py-0.5 rounded-full uppercase">
                      Current
                    </span>
                  )}
                </div>
                <p className="text-[10px] text-muted-foreground mt-1 leading-snug">
                  Load operational workspace for this portal scope.
                </p>
              </div>
            </button>
          );
        })}
      </div>

      <div className="border-t border-border/80 my-6" />

      <Button
        variant="ghost"
        size="sm"
        onClick={() => router.back()}
        className="w-full text-xs"
      >
        Go Back
      </Button>
    </GlassCard>
  );
}
