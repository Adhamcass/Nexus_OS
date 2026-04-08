import { DashboardHero } from "@/components/dashboard/dashboard-hero";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";

export default function HomePage() {
  return (
    <DashboardShell>
      <DashboardHero />
    </DashboardShell>
  );
}
