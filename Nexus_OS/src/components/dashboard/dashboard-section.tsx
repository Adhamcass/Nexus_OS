import type { ReactNode } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type DashboardSectionProps = {
  title: string;
  eyebrow?: string;
  description?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
  contentClassName?: string;
};

export function DashboardSection({
  title,
  eyebrow,
  description,
  action,
  children,
  className,
  contentClassName,
}: DashboardSectionProps) {
  return (
    <Card className={`nexus-panel rounded-[28px] border-white/10 ${className ?? ""}`.trim()}>
      <CardHeader className="gap-3 px-6 pt-6">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-2">
            {eyebrow ? (
              <p className="text-[11px] uppercase tracking-[0.24em] text-teal-200/70">{eyebrow}</p>
            ) : null}
            <div className="space-y-1">
              <CardTitle className="text-xl tracking-tight text-white">{title}</CardTitle>
              {description ? (
                <p className="max-w-2xl text-sm leading-6 text-slate-400">{description}</p>
              ) : null}
            </div>
          </div>
          {action ? <div className="shrink-0">{action}</div> : null}
        </div>
      </CardHeader>
      <CardContent className={`px-6 pb-6 ${contentClassName ?? ""}`.trim()}>{children}</CardContent>
    </Card>
  );
}
