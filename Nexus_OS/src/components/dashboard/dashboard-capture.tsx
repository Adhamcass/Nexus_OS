import Link from "next/link";
import { ArrowUpRight, Inbox, Layers3, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { getCaptureWorkspace } from "@/lib/ingestion/pipeline";

const workspace = getCaptureWorkspace();

export function DashboardCapture() {
  return (
    <Card className="nexus-panel rounded-[32px] border-white/10">
      <CardContent className="grid gap-5 p-6 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-300/20 bg-sky-300/10 px-3 py-1 text-[11px] uppercase tracking-[0.22em] text-sky-100">
            <Inbox className="h-3.5 w-3.5" />
            Capture inbox
          </div>
          <div>
            <h3 className="text-2xl font-semibold tracking-tight text-white">Turn new messages and files into reviewable quests</h3>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-300">
              Email forwards, WhatsApp exports, and uploaded study documents now pass through one deterministic intake pipeline before anything reaches the dashboard.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Button
              render={<Link href="/capture" />}
              className="h-11 rounded-2xl bg-sky-300 px-5 text-slate-950 hover:bg-sky-200"
            >
              Review capture queue
              <ArrowUpRight className="ml-2 h-4 w-4" />
            </Button>
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-slate-300">
              Forwarding address: <span className="font-medium text-white">capture@nexus-os.local</span>
            </div>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
          <MetricCard label="Queued captures" value={String(workspace.stats.totalCaptures)} detail="Stored for parsing and review" icon={Layers3} />
          <MetricCard label="Pending drafts" value={String(workspace.stats.pendingDrafts)} detail="Need a quick approval pass" icon={Sparkles} />
          <MetricCard label="Approved quests" value={String(workspace.stats.approvedDrafts)} detail="Already flowing into the quest inbox" icon={Inbox} />
        </div>
      </CardContent>
    </Card>
  );
}

type MetricCardProps = {
  label: string;
  value: string;
  detail: string;
  icon: typeof Inbox;
};

function MetricCard({ label, value, detail, icon: Icon }: MetricCardProps) {
  return (
    <div className="rounded-[26px] border border-white/10 bg-white/[0.03] p-4">
      <div className="flex items-center justify-between gap-3">
        <p className="text-xs uppercase tracking-[0.18em] text-slate-500">{label}</p>
        <Icon className="h-4 w-4 text-sky-200" />
      </div>
      <p className="mt-3 text-3xl font-semibold tracking-tight text-white">{value}</p>
      <p className="mt-2 text-sm text-slate-300">{detail}</p>
    </div>
  );
}
