import { RoleGuard } from "@/components/auth/RoleGuard";

export default function DoctorDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <RoleGuard allowedRoles={["Doctor"]}>{children}</RoleGuard>;
}
