import type { ReactNode } from "react";
import { Bell, Command, Search } from "lucide-react";
import { Button } from "@/components/ui/button";

type AppTopbarProps = {
  onOpenMenu?: ReactNode;
};

export function AppTopbar({ onOpenMenu }: AppTopbarProps) {
  return (
    <header className="sticky top-0 z-20 border-b border-white/10 bg-slate-950/70 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-3">
          {onOpenMenu}
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-teal-200/75">Dashboard</p>
            <h1 className="text-2xl font-semibold tracking-tight text-white">Today&apos;s Command Center</h1>
          </div>
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm text-slate-300">
            <Search className="h-4 w-4 text-slate-500" />
            Search and actions arrive in later milestones
          </div>
          <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm text-slate-200">
            <Bell className="h-4 w-4 text-teal-300" />
            Focus mode is stable
          </div>
          <Button className="rounded-2xl bg-teal-300 px-4 text-slate-950 hover:bg-teal-200">
            <Command className="mr-2 h-4 w-4" />
            Quick Start
          </Button>
        </div>
      </div>
    </header>
  );
}
