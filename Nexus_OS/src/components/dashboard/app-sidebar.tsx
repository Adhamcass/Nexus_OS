"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Inbox, LayoutDashboard, Mail, Sparkles, Target, Trophy } from "lucide-react";
import { shellNavigation } from "@/lib/dashboard/dashboard-data";

const navIcons = [LayoutDashboard, Inbox, Target, Mail, Trophy];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <div className="flex h-full flex-col justify-between">
      <div className="space-y-8">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-teal-400/20 bg-teal-400/10 px-3 py-1 text-[11px] uppercase tracking-[0.24em] text-teal-100">
            <Sparkles className="h-3.5 w-3.5" />
            Nexus_OS
          </div>
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-white">Medical Command</h2>
            <p className="mt-2 max-w-52 text-sm leading-6 text-slate-400">
              A premium operating system for classes, exams, life admin, and daily momentum.
            </p>
          </div>
        </div>

        <nav className="space-y-2">
          {shellNavigation.map((item, index) => {
            const Icon = navIcons[index];
            const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

            return (
              <Link
                key={item.label}
                href={item.href}
                className={`flex items-center gap-3 rounded-2xl border px-4 py-3 text-sm transition ${
                  active
                    ? "border-teal-300/25 bg-teal-400/10 text-teal-50 shadow-[0_0_24px_rgba(45,212,191,0.08)]"
                    : "border-white/8 bg-white/[0.03] text-slate-300 hover:border-white/15 hover:bg-white/[0.05]"
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="nexus-panel rounded-[28px] p-4">
        <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Build Rule</p>
        <p className="mt-2 text-sm leading-6 text-slate-200">
          Keep V1 clean, modular, and readable. Add weight only when the product truly needs it.
        </p>
      </div>
    </div>
  );
}
