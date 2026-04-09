import { ArrowRight, CalendarClock, Mail, Sparkles, Target, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DashboardMissions } from "@/components/dashboard/dashboard-missions";
import { DashboardSection } from "@/components/dashboard/dashboard-section";
import {
  dashboardSections,
  prioritySignals,
  whatMattersNow,
} from "@/lib/dashboard/dashboard-data";

const sectionIcons = {
  Missions: Target,
  Schedule: CalendarClock,
  "Important Updates": Mail,
  "XP / Progress": Trophy,
} as const;

export function DashboardPage() {
  return (
    <section className="space-y-4">
      <div className="grid gap-4 xl:grid-cols-[1.5fr_0.85fr]">
        <DashboardSection
          title="What matters now"
          eyebrow="Primary Focus"
          description="Start with the one panel that should answer what deserves your effort first, what anchor is coming up next, and why it matters."
          className="overflow-hidden"
          contentClassName="pt-2"
          action={
            <Button className="rounded-2xl bg-white text-slate-950 hover:bg-slate-100">
              Continue into V1
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          }
        >
          <div className="relative space-y-6">
            <div className="pointer-events-none absolute -right-20 -top-16 h-48 w-48 rounded-full bg-cyan-400/10 blur-3xl" />
            <div className="pointer-events-none absolute bottom-0 left-10 h-32 w-32 rounded-full bg-teal-300/10 blur-3xl" />

            <div className="relative space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-teal-400/20 bg-teal-400/10 px-3 py-1 text-[11px] uppercase tracking-[0.24em] text-teal-100">
                <Sparkles className="h-3.5 w-3.5" />
                {whatMattersNow.eyebrow}
              </div>
              <div className="space-y-2">
                <h2 className="max-w-3xl text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                  {whatMattersNow.title}
                </h2>
                <p className="max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
                  {whatMattersNow.description}
                </p>
              </div>
            </div>

            <div className="grid gap-3 md:grid-cols-3">
              {prioritySignals.map((signal) => (
                <div
                  key={signal.label}
                  className="rounded-[24px] border border-white/10 bg-slate-950/55 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]"
                >
                  <p className="text-xs uppercase tracking-[0.18em] text-slate-400">{signal.label}</p>
                  <p className="mt-3 text-lg font-semibold text-white">{signal.value}</p>
                  <p className="mt-2 text-sm text-slate-400">{signal.note}</p>
                </div>
              ))}
            </div>

            <div className="grid gap-3 lg:grid-cols-[1fr_0.72fr]">
              <div className="rounded-[24px] border border-white/10 bg-black/20 p-4">
                <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Now</p>
                <p className="mt-2 text-lg font-medium text-white">{whatMattersNow.now}</p>
                <p className="mt-2 text-sm leading-6 text-slate-400">{whatMattersNow.nowSupport}</p>
              </div>
              <div className="rounded-[24px] border border-white/10 bg-white/[0.03] p-4">
                <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Next anchor</p>
                <p className="mt-2 text-lg font-medium text-white">{whatMattersNow.next}</p>
                <p className="mt-2 text-sm leading-6 text-slate-400">{whatMattersNow.nextSupport}</p>
              </div>
            </div>
          </div>
        </DashboardSection>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-1">
          <DashboardMissions />

          {dashboardSections.slice(1, 2).map((section) => {
            const Icon = sectionIcons[section.title];

            return (
              <DashboardSection
                key={section.title}
                title={section.title}
                eyebrow={section.eyebrow}
                description={section.description}
                className="h-full"
              >
                <div className="flex h-full flex-col justify-between gap-5">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-teal-200">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="space-y-4">
                    <p className="text-base font-medium text-white">{section.placeholderTitle}</p>
                    <p className="text-sm leading-6 text-slate-400">{section.placeholderDescription}</p>
                  </div>
                </div>
              </DashboardSection>
            );
          })}
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {dashboardSections.slice(2).map((section) => {
          const Icon = sectionIcons[section.title];

          return (
            <DashboardSection
              key={section.title}
              title={section.title}
              eyebrow={section.eyebrow}
              description={section.description}
            >
              <div className="flex items-start gap-4 rounded-[24px] border border-white/10 bg-white/[0.03] p-5">
                <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-slate-950/70 text-sky-200">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="space-y-2">
                  <p className="text-base font-medium text-white">{section.placeholderTitle}</p>
                  <p className="text-sm leading-6 text-slate-400">{section.placeholderDescription}</p>
                </div>
              </div>
            </DashboardSection>
          );
        })}
      </div>
    </section>
  );
}
