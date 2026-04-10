import { ArrowRight, Orbit, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { heroMetrics, heroOverview } from "@/lib/dashboard/dashboard-data";

export function DashboardHero() {
  return (
    <section className="grid gap-4 xl:grid-cols-[1.35fr_0.65fr]">
      <Card className="nexus-panel overflow-hidden rounded-[32px] border-white/10">
        <CardContent className="relative p-6 sm:p-8">
          <div className="pointer-events-none absolute -right-16 top-0 h-56 w-56 rounded-full bg-cyan-400/12 blur-3xl" />
          <div className="pointer-events-none absolute bottom-0 left-20 h-40 w-40 rounded-full bg-teal-300/10 blur-3xl" />

          <div className="relative space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-teal-400/20 bg-teal-400/10 px-3 py-1 text-[11px] uppercase tracking-[0.24em] text-teal-100">
              <Orbit className="h-3.5 w-3.5" />
              {heroOverview.eyebrow}
            </div>

            <div className="max-w-3xl space-y-3">
              <h2 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                {heroOverview.title}
              </h2>
              <p className="max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
                {heroOverview.description}
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              {heroMetrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-[24px] border border-white/10 bg-slate-950/55 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]"
                >
                  <p className="text-xs uppercase tracking-[0.18em] text-slate-400">{metric.label}</p>
                  <p className="mt-3 text-xl font-semibold text-white">{metric.value}</p>
                  <p className="mt-2 text-sm text-slate-400">{metric.note}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-3 rounded-[24px] border border-white/10 bg-black/20 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-medium text-slate-100">{heroOverview.status}</p>
                <p className="mt-1 text-sm text-slate-400">{heroOverview.support}</p>
              </div>
              <Button className="rounded-2xl bg-white text-slate-950 hover:bg-slate-100">
                Continue setup
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="nexus-panel rounded-[32px] border-white/10">
        <CardContent className="flex h-full flex-col justify-between gap-6 p-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-300/20 bg-sky-400/10 px-3 py-1 text-[11px] uppercase tracking-[0.2em] text-sky-100">
              <ShieldCheck className="h-3.5 w-3.5" />
              Milestone 1
            </div>
            <h3 className="text-2xl font-semibold tracking-tight text-white">Shell first, signal first.</h3>
            <p className="text-sm leading-7 text-slate-300">
              The first build keeps the layout ambitious but disciplined: one strong shell, one strong hero, and just enough visual system to guide the next slices.
            </p>
          </div>

          <div className="space-y-3">
            <div className="rounded-[24px] border border-white/10 bg-white/[0.03] p-4">
              <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Now</p>
              <p className="mt-2 text-base font-medium text-white">Scaffold the command center</p>
            </div>
            <div className="rounded-[24px] border border-white/10 bg-white/[0.03] p-4">
              <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Next</p>
              <p className="mt-2 text-base font-medium text-white">Add focused widgets one at a time</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
