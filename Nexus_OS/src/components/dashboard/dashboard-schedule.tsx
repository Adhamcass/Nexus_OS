import { CalendarClock, MapPin } from "lucide-react";
import { DashboardSection } from "@/components/dashboard/dashboard-section";
import { scheduleOverview, scheduleSnapshot } from "@/lib/dashboard/dashboard-data";

export function DashboardSchedule() {
  return (
    <DashboardSection
      title="Schedule"
      eyebrow="Time Horizon"
      description="Upcoming anchors and protected time blocks for the day."
      className="h-full"
      action={
        <div className="rounded-2xl border border-white/10 bg-white/[0.04] px-3 py-2 text-right">
          <p className="text-[11px] uppercase tracking-[0.18em] text-slate-500">Next anchor</p>
          <p className="mt-1 text-sm font-medium text-white">{scheduleOverview.nextAnchor}</p>
        </div>
      }
    >
      <div className="space-y-4">
        <div className="rounded-[24px] border border-white/10 bg-slate-950/60 p-4">
          <div className="flex items-start gap-3">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-teal-100">
              <CalendarClock className="h-4 w-4" />
            </div>
            <div className="space-y-1">
              <p className="text-sm font-medium text-white">{scheduleOverview.title}</p>
              <p className="text-sm leading-6 text-slate-400">{scheduleOverview.description}</p>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          {scheduleSnapshot.map((item) => (
            <article
              key={item.id}
              className="rounded-[24px] border border-white/10 bg-white/[0.03] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.03)]"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex rounded-full border border-white/10 bg-slate-950/70 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-slate-300">
                      {item.kind}
                    </span>
                    <span className="text-sm text-slate-500">{item.time}</span>
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-base font-medium text-white">{item.title}</h3>
                    <p className="text-sm leading-6 text-slate-400">{item.description}</p>
                  </div>
                </div>

                <div className="rounded-[20px] border border-white/10 bg-slate-950/70 px-4 py-3 text-sm text-slate-300">
                  <p className="text-[11px] uppercase tracking-[0.18em] text-slate-500">State</p>
                  <p className="mt-1 font-medium text-white">{item.state}</p>
                </div>
              </div>

              <div className="mt-4 flex items-center gap-2 border-t border-white/8 pt-4 text-sm text-slate-400">
                <MapPin className="h-4 w-4 text-slate-500" />
                {item.location}
              </div>
            </article>
          ))}
        </div>
      </div>
    </DashboardSection>
  );
}
