import { PageHeader } from "@/components/shared/PageHeader";
import { EmptyState } from "@/components/shared/EmptyState";
import { GlassCard } from "@/components/cards/GlassCard";
import { ShieldCheck } from "lucide-react";

export default function AdminDashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Admin Console"
        subtitle="Full clinic control — users, billing, compliance, and system settings."
        breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Admin" }]}
      />
      <GlassCard padding="lg">
        <EmptyState
          icon={<ShieldCheck className="h-8 w-8" />}
          title="Admin console coming soon"
          description="The full admin console with multi-clinic management, user permissions, compliance monitoring, and system configuration is coming in the next release."
        />
      </GlassCard>
    </div>
  );
}
