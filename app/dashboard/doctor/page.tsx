import { PageHeader } from "@/components/shared/PageHeader";
import { EmptyState } from "@/components/shared/EmptyState";
import { GlassCard } from "@/components/cards/GlassCard";
import { Stethoscope } from "lucide-react";

export default function DoctorDashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Doctor Portal"
        subtitle="Your schedule, patient queue, and clinical tools."
        breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Doctor Portal" }]}
      />
      <GlassCard padding="lg">
        <EmptyState
          icon={<Stethoscope className="h-8 w-8" />}
          title="Doctor portal coming soon"
          description="The full doctor portal with schedule management, patient histories, and AI-assisted notes will be available in the next release."
        />
      </GlassCard>
    </div>
  );
}
