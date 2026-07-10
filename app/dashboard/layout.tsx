import { SidebarProvider } from "@/contexts/SidebarContext";
import { DashboardShell } from "@/components/layout/DashboardShell";

export default function DashboardRouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider defaultOpen defaultCollapsed={false}>
      <DashboardShell>
        {children}
      </DashboardShell>
    </SidebarProvider>
  );
}
