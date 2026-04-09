import type { ReactNode } from "react";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { AppSidebar } from "@/components/dashboard/app-sidebar";
import { AppTopbar } from "@/components/dashboard/app-topbar";

type DashboardShellProps = {
  children: ReactNode;
};

export function DashboardShell({ children }: DashboardShellProps) {
  const mobileMenuTrigger = (
    <Sheet>
      <SheetTrigger
        render={
          <Button variant="outline" size="icon" className="border-white/15 bg-slate-900/70 lg:hidden" />
        }
      >
        <Menu className="h-4 w-4" />
      </SheetTrigger>
      <SheetContent side="left" className="w-72 border-white/10 bg-slate-950 p-6">
        <AppSidebar />
      </SheetContent>
    </Sheet>
  );

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,rgba(45,212,191,0.16),transparent_28%),radial-gradient(circle_at_top_right,rgba(59,130,246,0.14),transparent_24%),linear-gradient(180deg,#020617_0%,#06101f_100%)] text-slate-100">
      <aside className="fixed inset-y-0 left-0 hidden w-72 border-r border-white/10 bg-slate-950/72 p-6 backdrop-blur-xl lg:block">
        <AppSidebar />
      </aside>

      <div className="lg:pl-72">
        <AppTopbar onOpenMenu={mobileMenuTrigger} />
        <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6">{children}</main>
      </div>
    </div>
  );
}
