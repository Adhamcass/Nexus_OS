import { Flame, TrendingUp, Trophy } from "lucide-react";
import { DashboardSection } from "@/components/dashboard/dashboard-section";
import { progressSummary, weeklyMomentum } from "@/lib/dashboard/dashboard-data";

export function DashboardProgress() {
  const progressPercent = Math.round(
    (progressSummary.currentXp / progressSummary.nextLevelXp) * 100
  );

  return (
    <DashboardSection
      title="XP / Progress"
      eyebrow="Momentum"
      description="Progress cues that reinforce consistency without becoming a full tracker."
      action={
        <div className="rounded-2xl border border-white/10 bg-white/[0.04] px-3 py-2 text-right">
          <p className="text-[11px] uppercase tracking-[0.18em] text-slate-500">Level</p>
          <p className="mt-1 text-sm font-medium text-white">{progressSummary.level}</p>
        </div>
      }
    >
      <div className="space-y-4">
        <div className="rounded-[24px] border border-white/10 bg-slate-950/60 p-5">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-2">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-teal-100">
                <Trophy className="h-5 w-5" />
              </div>
              <div className="space-y-1">
                <p className="text-base font-medium text-white">{progressSummary.headline}</p>
                <p className="text-sm leading-6 text-slate-400">{progressSummary.support}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Next level</p>
              <p className="mt-1 text-lg font-semibold text-white">
                {progressSummary.currentXp} / {progressSummary.nextLevelXp} XP
              </p>
            </div>
          </div>

          <div className="mt-4 space-y-2">
            <div className="h-3 overflow-hidden rounded-full bg-white/8">
              <div
                className="h-full rounded-full bg-[linear-gradient(90deg,rgba(45,212,191,0.95),rgba(59,130,246,0.9))]"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <div className="flex items-center justify-between text-sm text-slate-400">
              <span>{progressPercent}% to next level</span>
              <span>{progressSummary.remainingXp} XP remaining</span>
            </div>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-[22px] border border-white/10 bg-white/[0.03] p-4">
            <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Weekly gain</p>
            <div className="mt-2 flex items-center gap-2 text-base font-medium text-white">
              <TrendingUp className="h-4 w-4 text-teal-200" />
              {progressSummary.weeklyGain}
            </div>
          </div>
          <div className="rounded-[22px] border border-white/10 bg-white/[0.03] p-4">
            <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Streak</p>
            <div className="mt-2 flex items-center gap-2 text-base font-medium text-white">
              <Flame className="h-4 w-4 text-amber-200" />
              {progressSummary.streak}
            </div>
          </div>
          <div className="rounded-[22px] border border-white/10 bg-white/[0.03] p-4">
            <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Focus rating</p>
            <p className="mt-2 text-base font-medium text-white">{progressSummary.focusRating}</p>
          </div>
        </div>

        <div className="space-y-3">
          {weeklyMomentum.map((item) => (
            <div
              key={item.label}
              className="flex items-center justify-between rounded-[20px] border border-white/10 bg-white/[0.03] px-4 py-3"
            >
              <div>
                <p className="text-sm font-medium text-white">{item.label}</p>
                <p className="text-sm text-slate-500">{item.note}</p>
              </div>
              <p className="text-sm font-medium text-teal-100">{item.value}</p>
            </div>
          ))}
        </div>
      </div>
    </DashboardSection>
  );
}
