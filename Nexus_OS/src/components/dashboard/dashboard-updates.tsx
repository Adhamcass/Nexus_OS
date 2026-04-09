import { AlertCircle, Mail, ShieldAlert } from "lucide-react";
import { DashboardSection } from "@/components/dashboard/dashboard-section";
import { importantUpdates, updatesSummary } from "@/lib/dashboard/dashboard-data";

const urgencyIcons = {
  High: ShieldAlert,
  Medium: AlertCircle,
  Low: Mail,
} as const;

export function DashboardUpdates() {
  return (
    <DashboardSection
      title="Important Updates"
      eyebrow="Signal Feed"
      description="High-signal messages that need attention without opening a full inbox."
      action={
        <div className="rounded-2xl border border-white/10 bg-white/[0.04] px-3 py-2 text-right">
          <p className="text-[11px] uppercase tracking-[0.18em] text-slate-500">Needs attention</p>
          <p className="mt-1 text-sm font-medium text-white">{updatesSummary.needsAttention}</p>
        </div>
      }
    >
      <div className="space-y-4">
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-[22px] border border-white/10 bg-slate-950/60 p-4">
            <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Priority sender</p>
            <p className="mt-2 text-base font-medium text-white">{updatesSummary.prioritySender}</p>
          </div>
          <div className="rounded-[22px] border border-white/10 bg-slate-950/60 p-4">
            <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Clearance window</p>
            <p className="mt-2 text-base font-medium text-white">{updatesSummary.clearanceWindow}</p>
          </div>
          <div className="rounded-[22px] border border-white/10 bg-slate-950/60 p-4">
            <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Goal</p>
            <p className="mt-2 text-base font-medium text-white">{updatesSummary.goal}</p>
          </div>
        </div>

        <div className="space-y-3">
          {importantUpdates.map((update) => {
            const Icon = urgencyIcons[update.urgency];

            return (
              <article
                key={update.id}
                className="rounded-[24px] border border-white/10 bg-white/[0.03] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.03)]"
              >
                <div className="flex items-start gap-4">
                  <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-slate-950/70 text-sky-100">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1 space-y-2">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                      <div className="space-y-1">
                        <p className="text-sm font-medium text-white">{update.title}</p>
                        <p className="text-sm text-slate-500">{update.source}</p>
                      </div>
                      <div className="text-sm text-slate-500">{update.receivedAt}</div>
                    </div>
                    <p className="text-sm leading-6 text-slate-400">{update.preview}</p>
                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <span className="inline-flex rounded-full border border-white/10 bg-slate-950/70 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-slate-300">
                        {update.urgency} urgency
                      </span>
                      <span className="text-sm text-teal-100">{update.action}</span>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </DashboardSection>
  );
}
