import { PageHeader } from "@/components/shared/PageHeader";
import { EmptyState } from "@/components/shared/EmptyState";
import { GlassCard } from "@/components/cards/GlassCard";
import { User } from "lucide-react";

export default function PatientDashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Patient Portal"
        subtitle="Your health journey, appointments, and records in one place."
        breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Patient Portal" }]}
      />
      <GlassCard padding="lg">
        <EmptyState
          icon={<User className="h-8 w-8" />}
          title="Patient portal coming soon"
          description="The full patient portal with appointment history, medical records, and billing will be available in the next release."
        />
      </GlassCard>
    </div>
  );
}
