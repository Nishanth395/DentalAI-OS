import { RoleGuard } from "@/components/auth/RoleGuard";

export default function PatientDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <RoleGuard allowedRoles={["Patient"]}>{children}</RoleGuard>;
}
