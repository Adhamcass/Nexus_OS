import { DashboardCapture } from "@/components/dashboard/dashboard-capture";
import { DashboardHero } from "@/components/dashboard/dashboard-hero";
import { DashboardQuests } from "@/components/dashboard/dashboard-quests";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";

export default function HomePage() {
  return (
    <DashboardShell>
      <div className="space-y-4">
        <DashboardHero />
        <DashboardCapture />
        <DashboardQuests />
      </div>
    </DashboardShell>
  );
}
