import { RoleGuard } from "@/components/auth/RoleGuard";

export default function ReceptionDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <RoleGuard allowedRoles={["Receptionist"]}>{children}</RoleGuard>;
}
