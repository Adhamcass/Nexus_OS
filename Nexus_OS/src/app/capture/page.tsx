import { CaptureWorkbench } from "@/components/capture/capture-workbench";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { getCaptureWorkspace } from "@/lib/ingestion/pipeline";

export default function CapturePage() {
  const workspace = getCaptureWorkspace();

  return (
    <DashboardShell>
      <CaptureWorkbench workspace={workspace} />
    </DashboardShell>
  );
}
