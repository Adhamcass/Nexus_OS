import { Clock3, Flame, Target } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DashboardSection } from "@/components/dashboard/dashboard-section";
import { missionsSummary, todayMissions } from "@/lib/dashboard/dashboard-data";

const statusStyles = {
  "In Focus": "border-teal-400/25 bg-teal-400/10 text-teal-100",
  Queued: "border-sky-400/20 bg-sky-400/10 text-sky-100",
  Blocked: "border-amber-400/20 bg-amber-400/10 text-amber-100",
} as const;

export function DashboardMissions() {
  return (
    <DashboardSection
      title="Missions"
      eyebrow="Execution Queue"
      description="A focused list of the tasks that deserve action today."
      className="h-full"
      action={
        <div className="rounded-2xl border border-white/10 bg-white/[0.04] px-3 py-2 text-right">
          <p className="text-[11px] uppercase tracking-[0.18em] text-slate-500">Today</p>
          <p className="mt-1 text-sm font-medium text-white">
            {missionsSummary.completed} / {missionsSummary.total} complete
          </p>
        </div>
      }
    >
      <div className="space-y-4">
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-[22px] border border-white/10 bg-slate-950/60 p-4">
            <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Primary lane</p>
            <p className="mt-2 text-base font-medium text-white">{missionsSummary.primaryLane}</p>
          </div>
          <div className="rounded-[22px] border border-white/10 bg-slate-950/60 p-4">
            <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Estimated load</p>
            <p className="mt-2 text-base font-medium text-white">{missionsSummary.estimatedLoad}</p>
          </div>
          <div className="rounded-[22px] border border-white/10 bg-slate-950/60 p-4">
            <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Momentum</p>
            <div className="mt-2 flex items-center gap-2 text-base font-medium text-white">
              <Flame className="h-4 w-4 text-teal-200" />
              {missionsSummary.momentum}
            </div>
          </div>
        </div>

        <div className="space-y-3">
          {todayMissions.map((mission) => (
            <article
              key={mission.id}
              className="rounded-[24px] border border-white/10 bg-white/[0.03] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.03)]"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-slate-950/70 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-slate-300">
                      <Target className="h-3.5 w-3.5 text-teal-200" />
                      {mission.category}
                    </span>
                    <span
                      className={`inline-flex rounded-full border px-3 py-1 text-[11px] uppercase tracking-[0.18em] ${
                        statusStyles[mission.status]
                      }`}
                    >
                      {mission.status}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <h3 className="text-base font-medium text-white">{mission.title}</h3>
                    <p className="text-sm leading-6 text-slate-400">{mission.description}</p>
                  </div>
                </div>

                <div className="rounded-[20px] border border-white/10 bg-slate-950/70 px-4 py-3 text-sm text-slate-300">
                  <p className="text-[11px] uppercase tracking-[0.18em] text-slate-500">Priority</p>
                  <p className="mt-1 font-medium text-white">{mission.priority}</p>
                </div>
              </div>

              <div className="mt-4 flex flex-col gap-3 border-t border-white/8 pt-4 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-wrap items-center gap-4">
                  <span className="inline-flex items-center gap-2">
                    <Clock3 className="h-4 w-4 text-slate-500" />
                    {mission.time}
                  </span>
                  <span>{mission.effort}</span>
                </div>
                <Button
                  variant="ghost"
                  className="justify-start rounded-2xl px-0 text-teal-100 hover:bg-transparent hover:text-white"
                >
                  {mission.cta}
                </Button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </DashboardSection>
  );
}
